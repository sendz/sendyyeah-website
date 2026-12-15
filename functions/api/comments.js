import {
  RATE_LIMIT,
  hashIp,
  normalizePageId,
  validateCommentPayload,
  verifyTurnstileToken,
} from "../_lib/comments.js";

function json(data, status = 200, extraHeaders = {}) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store",
      ...extraHeaders,
    },
  });
}

function getDatabase(env) {
  return env && env.COMMENTS_DB ? env.COMMENTS_DB : null;
}

function toPublicComment(row) {
  return {
    id: row.id,
    parentId: row.parent_id || null,
    name: row.name,
    emailHash: row.email_hash,
    websiteUrl: row.website_url || null,
    comment: row.body,
    createdAt: row.created_at,
  };
}

function isSameOrigin(request) {
  const origin = request.headers.get("Origin");
  if (!origin) {
    return true;
  }

  try {
    return new URL(origin).host === new URL(request.url).host;
  } catch {
    return false;
  }
}

export async function onRequestGet({ request, env }) {
  const url = new URL(request.url);
  const pageId = normalizePageId(url.searchParams.get("page"));

  if (!pageId) {
    return json({ error: "Invalid page." }, 400);
  }

  const commentsDb = getDatabase(env);
  if (!commentsDb) {
    console.error("Comments database binding COMMENTS_DB is not configured.");
    return json({ error: "Comments are not configured yet." }, 500);
  }

  try {
    const { results } = await commentsDb
      .prepare(
        `SELECT id, parent_id, name, email_hash, website_url, body, created_at
         FROM comments
         WHERE page_id = ? AND status = 'approved'
         ORDER BY created_at ASC, id ASC
         LIMIT 500`
      )
      .bind(pageId)
      .all();

    return json({
      comments: (results || []).map(toPublicComment),
    });
  } catch (error) {
    console.error("Failed to load comments:", error);
    return json({ error: "Unable to load comments right now." }, 500);
  }
}

export async function onRequestPost({ request, env }) {
  if (!isSameOrigin(request)) {
    return json({ error: "Forbidden." }, 403);
  }

  const contentType = request.headers.get("Content-Type") || "";
  if (!contentType.includes("application/json")) {
    return json({ error: "Expected a JSON request." }, 415);
  }

  let rawBody;
  try {
    rawBody = await request.text();
  } catch {
    return json({ error: "Unable to read the request." }, 400);
  }

  if (rawBody.length > 12000) {
    return json({ error: "Your comment is too long." }, 413);
  }

  let payload;
  try {
    payload = JSON.parse(rawBody);
  } catch {
    return json({ error: "Invalid request." }, 400);
  }

  if (
    payload &&
    typeof payload.honeypot === "string" &&
    payload.honeypot.trim() !== ""
  ) {
    return json({ error: "Your comment could not be submitted." }, 400);
  }

  const validation = validateCommentPayload(payload);
  if (!validation.valid) {
    return json(
      {
        error: "Please check the highlighted fields.",
        fields: validation.errors,
      },
      400
    );
  }

  const commentsDb = getDatabase(env);
  if (!commentsDb) {
    console.error("Comments database binding COMMENTS_DB is not configured.");
    return json({ error: "Comments are not configured yet." }, 500);
  }

  const { pageId, parentId, name, emailHash, websiteUrl, comment } =
    validation.value;

  try {
    const ip = request.headers.get("CF-Connecting-IP") || "unknown";
    const requestHostname = new URL(request.url).hostname.toLowerCase();
    const isLocalHost =
      requestHostname === "localhost" ||
      requestHostname === "127.0.0.1" ||
      requestHostname === "::1";

    const turnstileSecret = [
      env.TURNSTILE_SECRET_KEY,
      env.TURNSTILE_SECRET,
    ].find((value) => typeof value === "string" && value.trim());

    if (!turnstileSecret && !isLocalHost) {
      console.error("Turnstile secret key is not configured.");
      return json({ error: "Comments are not configured yet." }, 500);
    }

    if (turnstileSecret) {
      const turnstileToken =
        typeof payload.turnstileToken === "string"
          ? payload.turnstileToken.trim()
          : "";

      if (!turnstileToken) {
        return json(
          {
            error: "Please complete the verification challenge.",
            fields: {
              turnstile: "Please complete the verification challenge.",
            },
          },
          400
        );
      }

      const verification = await verifyTurnstileToken({
        token: turnstileToken,
        secret: turnstileSecret.trim(),
        remoteIp: ip,
        requestHostname,
        allowLocalhost: isLocalHost,
      });

      if (!verification.success) {
        return json(
          {
            error: verification.error,
            fields: { turnstile: verification.error },
          },
          400
        );
      }
    }

    if (parentId) {
      const parent = await commentsDb
        .prepare("SELECT id, page_id FROM comments WHERE id = ? AND status = 'approved'")
        .bind(parentId)
        .first();

      if (!parent || parent.page_id !== pageId) {
        return json(
          {
            error: "The comment you are replying to could not be found.",
            fields: { parentId: "Reply target not found." },
          },
          400
        );
      }
    }

    const ipHash = await hashIp(ip, env.IP_HASH_SALT);
    const rateLimitCutoff = new Date(
      Date.now() - RATE_LIMIT.windowMs
    ).toISOString();

    const rate = await commentsDb
      .prepare(
        "SELECT COUNT(*) AS count FROM comments WHERE ip_hash = ? AND created_at >= ?"
      )
      .bind(ipHash, rateLimitCutoff)
      .first();

    if (rate && Number(rate.count) >= RATE_LIMIT.max) {
      return json(
        {
          error:
            "You are commenting too quickly. Please try again in a few minutes.",
        },
        429
      );
    }

    const id = crypto.randomUUID();
    const createdAt = new Date().toISOString();

    await commentsDb
      .prepare(
        `INSERT INTO comments
          (id, page_id, parent_id, name, email_hash, website_url, body, status, created_at, ip_hash)
         VALUES (?, ?, ?, ?, ?, ?, ?, 'approved', ?, ?)`
      )
      .bind(
        id,
        pageId,
        parentId,
        name,
        emailHash,
        websiteUrl,
        comment,
        createdAt,
        ipHash
      )
      .run();

    return json(
      {
        comment: toPublicComment({
          id,
          parent_id: parentId,
          name,
          email_hash: emailHash,
          website_url: websiteUrl,
          body: comment,
          created_at: createdAt,
        }),
      },
      201
    );
  } catch (error) {
    console.error("Failed to create comment:", error);
    return json({ error: "Unable to post your comment right now." }, 500);
  }
}
