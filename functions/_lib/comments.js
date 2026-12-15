import md5 from "blueimp-md5";

export const COMMENT_LIMITS = {
  nameMin: 2,
  nameMax: 60,
  emailMax: 254,
  websiteUrlMax: 300,
  commentMin: 1,
  commentMax: 5000,
};

export const RATE_LIMIT = {
  max: 5,
  windowMs: 10 * 60 * 1000,
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PARENT_ID_PATTERN = /^[A-Za-z0-9-]{1,64}$/;

export function normalizePageId(value) {
  if (typeof value !== "string") {
    return null;
  }

  const page = value.trim().split("#")[0].split("?")[0];

  if (!page.startsWith("/") || page.startsWith("//") || page.length > 300) {
    return null;
  }

  if (/[\s\\]/.test(page)) {
    return null;
  }

  return page.replace(/\/+$/, "") || "/";
}

function cleanSingleLine(value) {
  return value
    .replace(/[\u0000-\u001F\u007F]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function cleanComment(value) {
  return value
    .replace(/\r\n?/g, "\n")
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "")
    .trim();
}

export function normalizeWebsiteUrl(value) {
  if (value === undefined || value === null || value === "") {
    return { valid: true, value: null };
  }

  if (typeof value !== "string") {
    return { valid: false, value: null };
  }

  const trimmed = value.trim();
  if (!trimmed) {
    return { valid: true, value: null };
  }

  if (trimmed.length > COMMENT_LIMITS.websiteUrlMax) {
    return { valid: false, value: null };
  }

  const candidate = /^[A-Za-z][A-Za-z\d+.-]*:/.test(trimmed)
    ? trimmed
    : `https://${trimmed}`;

  try {
    const url = new URL(candidate);

    if (
      (url.protocol !== "http:" && url.protocol !== "https:") ||
      !url.hostname ||
      url.username ||
      url.password
    ) {
      return { valid: false, value: null };
    }

    if (url.href.length > COMMENT_LIMITS.websiteUrlMax) {
      return { valid: false, value: null };
    }

    return { valid: true, value: url.href };
  } catch {
    return { valid: false, value: null };
  }
}

export function validateCommentPayload(payload) {
  const input = payload && typeof payload === "object" ? payload : {};
  const errors = {};

  const pageId = normalizePageId(input.pageId);
  if (!pageId) {
    errors.pageId = "Invalid page.";
  }

  let parentId = null;
  if (input.parentId !== undefined && input.parentId !== null && input.parentId !== "") {
    if (
      typeof input.parentId !== "string" ||
      !PARENT_ID_PATTERN.test(input.parentId.trim())
    ) {
      errors.parentId = "Invalid reply target.";
    } else {
      parentId = input.parentId.trim();
    }
  }

  const name = typeof input.name === "string" ? cleanSingleLine(input.name) : "";
  if (name.length < COMMENT_LIMITS.nameMin) {
    errors.name = "Please enter your name.";
  } else if (name.length > COMMENT_LIMITS.nameMax) {
    errors.name = `Name must be ${COMMENT_LIMITS.nameMax} characters or fewer.`;
  }

  const email = typeof input.email === "string" ? input.email.trim().toLowerCase() : "";
  if (!email) {
    errors.email = "Please enter your email address.";
  } else if (email.length > COMMENT_LIMITS.emailMax || !EMAIL_PATTERN.test(email)) {
    errors.email = "Please enter a valid email address.";
  }

  const websiteUrl = normalizeWebsiteUrl(input.websiteUrl);
  if (!websiteUrl.valid) {
    errors.websiteUrl = "Please enter a valid website URL.";
  }

  const comment =
    typeof input.comment === "string" ? cleanComment(input.comment) : "";
  if (comment.length < COMMENT_LIMITS.commentMin) {
    errors.comment = "Please write a comment.";
  } else if (comment.length > COMMENT_LIMITS.commentMax) {
    errors.comment = `Comment must be ${COMMENT_LIMITS.commentMax} characters or fewer.`;
  }

  if (Object.keys(errors).length > 0) {
    return { valid: false, errors };
  }

  return {
    valid: true,
    errors: {},
    value: {
      pageId,
      parentId,
      name,
      emailHash: md5(email),
      websiteUrl: websiteUrl.value,
      comment,
    },
  };
}

const TURNSTILE_VERIFY_URL =
  "https://challenges.cloudflare.com/turnstile/v0/siteverify";

export async function verifyTurnstileToken({
  token,
  secret,
  remoteIp,
  requestHostname,
  allowLocalhost = false,
}) {
  const formData = new FormData();
  formData.append("secret", secret);
  formData.append("response", token);

  if (remoteIp && remoteIp !== "unknown") {
    formData.append("remoteip", remoteIp);
  }

  let result;
  try {
    const response = await fetch(TURNSTILE_VERIFY_URL, {
      method: "POST",
      body: formData,
      signal: AbortSignal.timeout(5000),
    });

    if (!response.ok) {
      console.error("Turnstile verification returned", response.status);
      return {
        success: false,
        error: "Verification service is unavailable. Please try again.",
      };
    }

    result = await response.json();
  } catch (error) {
    console.error("Turnstile verification request failed:", error);
    return {
      success: false,
      error: "Verification service is unavailable. Please try again.",
    };
  }

  if (!result || result.success !== true) {
    return {
      success: false,
      error: "Verification failed. Please try again.",
    };
  }

  if (result.action && result.action !== "comment") {
    return {
      success: false,
      error: "Verification failed. Please try again.",
    };
  }

  const verifiedHostname =
    typeof result.hostname === "string" ? result.hostname.toLowerCase() : "";

  if (
    !allowLocalhost &&
    (!verifiedHostname || verifiedHostname !== requestHostname.toLowerCase())
  ) {
    return {
      success: false,
      error: "Verification failed. Please try again.",
    };
  }

  return { success: true, error: "" };
}

export async function hashIp(ip, salt) {
  const value = `${salt || "sendyyeah-comments-dev-salt"}:${ip || "unknown"}`;
  const digest = await crypto.subtle.digest(
    "SHA-256",
    new TextEncoder().encode(value)
  );

  return Array.from(new Uint8Array(digest))
    .map((byte) => byte.toString(16).padStart(2, "0"))
    .join("");
}
