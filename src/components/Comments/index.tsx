import React, { useEffect, useId, useMemo, useRef, useState } from "react";
import { useLocation } from "@docusaurus/router";
import useBaseUrl from "@docusaurus/useBaseUrl";
import useDocusaurusContext from "@docusaurus/useDocusaurusContext";
import { useColorMode } from "@docusaurus/theme-common";
import styles from "./Comments.module.css";

const LIMITS = {
  nameMin: 2,
  nameMax: 60,
  emailMax: 254,
  websiteUrlMax: 300,
  commentMax: 5000,
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const TURNSTILE_SCRIPT_ID = "cf-turnstile-script";
const TURNSTILE_SCRIPT_URL =
  "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";

type TurnstileRenderOptions = {
  sitekey: string;
  action?: string;
  theme?: "light" | "dark" | "auto";
  callback?: (token: string) => void;
  "expired-callback"?: () => void;
  "timeout-callback"?: () => void;
  "error-callback"?: () => void;
};

type TurnstileApi = {
  render: (container: HTMLElement, options: TurnstileRenderOptions) => string;
  remove: (widgetId?: string) => void;
  reset: (widgetId?: string) => void;
};

declare global {
  interface Window {
    turnstile?: TurnstileApi;
  }
}

let turnstileScriptPromise: Promise<void> | null = null;

function loadTurnstileScript() {
  if (typeof window === "undefined") {
    return Promise.reject(new Error("Turnstile is unavailable."));
  }

  if (window.turnstile) {
    return Promise.resolve();
  }

  if (!turnstileScriptPromise) {
    turnstileScriptPromise = new Promise<void>((resolve, reject) => {
      const existing = document.getElementById(TURNSTILE_SCRIPT_ID);

      if (existing) {
        existing.addEventListener("load", () => resolve());
        existing.addEventListener("error", () => reject(new Error("Turnstile failed to load.")));
        return;
      }

      const script = document.createElement("script");
      script.id = TURNSTILE_SCRIPT_ID;
      script.src = TURNSTILE_SCRIPT_URL;
      script.async = true;
      script.defer = true;
      script.onload = () => resolve();
      script.onerror = () => {
        turnstileScriptPromise = null;
        script.remove();
        reject(new Error("Turnstile failed to load."));
      };
      document.head.appendChild(script);
    });
  }

  return turnstileScriptPromise;
}

type CommentData = {
  id: string;
  parentId: string | null;
  name: string;
  emailHash: string;
  websiteUrl: string | null;
  comment: string;
  createdAt: string;
};

type CommentNode = CommentData & {
  children: CommentNode[];
};

type FieldErrors = Partial<
  Record<
    "name" | "email" | "websiteUrl" | "comment" | "parentId" | "turnstile",
    string
  >
>;

type ReplyTarget = {
  id: string;
  name: string;
};

type CommentsProps = {
  pageId?: string;
};

const dateFormatter = new Intl.DateTimeFormat("en", {
  year: "numeric",
  month: "short",
  day: "numeric",
});

function normalizePageId(pathname: string) {
  const path = pathname.split("#")[0].split("?")[0];
  if (!path || path === "/") {
    return "/";
  }
  return path.replace(/\/+$/, "");
}

function toErrorMessage(value: unknown, fallback: string) {
  if (typeof value === "string" && value.trim()) {
    return value;
  }

  if (value && typeof value === "object") {
    const message = (value as { message?: unknown }).message;
    if (typeof message === "string" && message.trim()) {
      return message;
    }
  }

  return fallback;
}

function sanitizeFieldErrors(value: unknown): FieldErrors {
  if (!value || typeof value !== "object" || Array.isArray(value)) {
    return {};
  }

  const allowed: Array<keyof FieldErrors> = [
    "name",
    "email",
    "websiteUrl",
    "comment",
    "parentId",
    "turnstile",
  ];
  const next: FieldErrors = {};

  for (const key of allowed) {
    const entry = (value as Record<string, unknown>)[key];
    if (typeof entry === "string" && entry.trim()) {
      next[key] = entry;
    }
  }

  return next;
}

function isCommentData(value: unknown): value is CommentData {
  if (!value || typeof value !== "object") {
    return false;
  }

  const comment = value as Partial<CommentData>;
  return (
    typeof comment.id === "string" &&
    typeof comment.name === "string" &&
    typeof comment.emailHash === "string" &&
    typeof comment.comment === "string" &&
    typeof comment.createdAt === "string" &&
    (comment.websiteUrl === undefined ||
      comment.websiteUrl === null ||
      typeof comment.websiteUrl === "string")
  );
}

function getSafeWebsiteUrl(value: string | null | undefined) {
  if (!value) {
    return null;
  }

  try {
    const url = new URL(value);
    return (url.protocol === "http:" || url.protocol === "https:") &&
      !url.username &&
      !url.password
      ? url.href
      : null;
  } catch {
    return null;
  }
}

function isValidWebsiteUrl(value: string) {
  const trimmed = value.trim();
  if (!trimmed) {
    return true;
  }

  if (trimmed.length > LIMITS.websiteUrlMax) {
    return false;
  }

  const candidate = /^[A-Za-z][A-Za-z\d+.-]*:/.test(trimmed)
    ? trimmed
    : `https://${trimmed}`;

  try {
    const url = new URL(candidate);
    return (
      (url.protocol === "http:" || url.protocol === "https:") &&
      Boolean(url.hostname) &&
      !url.username &&
      !url.password &&
      url.href.length <= LIMITS.websiteUrlMax
    );
  } catch {
    return false;
  }
}

function buildTree(comments: CommentData[]): CommentNode[] {
  const byId = new Map<string, CommentNode>();
  const roots: CommentNode[] = [];

  for (const comment of comments) {
    byId.set(comment.id, { ...comment, children: [] });
  }

  for (const comment of comments) {
    const node = byId.get(comment.id);
    if (!node) {
      continue;
    }

    const parent = comment.parentId ? byId.get(comment.parentId) : undefined;
    if (parent) {
      parent.children.push(node);
    } else {
      roots.push(node);
    }
  }

  return roots;
}

function formatDate(value: string) {
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? value : dateFormatter.format(date);
}

function CommentItem({
  comment,
  depth,
  parentName,
  onReply,
}: {
  comment: CommentNode;
  depth: number;
  parentName?: string;
  onReply: (comment: CommentData) => void;
}) {
  const visualDepth = Math.min(depth, 3);
  const avatarUrl = `https://secure.gravatar.com/avatar/${comment.emailHash}?d=mp&s=96&r=g`;
  const websiteUrl = getSafeWebsiteUrl(comment.websiteUrl);

  return (
    <li className={styles.threadItem}>
      <article
        className={styles.comment}
        aria-label={`Comment by ${comment.name}`}
      >
        <img
          className={styles.avatar}
          src={avatarUrl}
          alt=""
          width={40}
          height={40}
          loading="lazy"
          decoding="async"
          referrerPolicy="no-referrer"
        />
        <div className={styles.commentBody}>
          <header className={styles.commentHeader}>
            {websiteUrl ? (
              <a
                className={styles.authorLink}
                href={websiteUrl}
                target="_blank"
                rel="nofollow ugc noopener noreferrer"
              >
                {comment.name}
              </a>
            ) : (
              <span className={styles.author}>{comment.name}</span>
            )}
            <time className={styles.time} dateTime={comment.createdAt}>
              {formatDate(comment.createdAt)}
            </time>
          </header>
          {depth > 3 && parentName && (
            <p className={styles.replyContext}>Replying to {parentName}</p>
          )}
          <p className={styles.commentText}>{comment.comment}</p>
          <button
            type="button"
            className={styles.replyButton}
            onClick={() => onReply(comment)}
            aria-label={`Reply to ${comment.name}`}
          >
            Reply
          </button>
        </div>
      </article>

      {comment.children.length > 0 && (
        <ol
          className={
            visualDepth < 3 ? styles.replies : styles.repliesFlush
          }
        >
          {comment.children.map((child) => (
            <CommentItem
              key={child.id}
              comment={child}
              depth={depth + 1}
              parentName={comment.name}
              onReply={onReply}
            />
          ))}
        </ol>
      )}
    </li>
  );
}

export default function Comments({ pageId }: CommentsProps) {
  const location = useLocation();
  const apiUrl = useBaseUrl("/api/comments");
  const reactId = useId().replace(/:/g, "");
  const idPrefix = `comments-${reactId}`;
  const currentPageId = normalizePageId(pageId ?? location.pathname);
  const { siteConfig } = useDocusaurusContext();
  const { colorMode } = useColorMode();
  const turnstileSiteKey =
    (siteConfig.customFields?.turnstileSiteKey as string | undefined) || "";

  const [comments, setComments] = useState<CommentData[]>([]);
  const [loadState, setLoadState] = useState<"loading" | "ready" | "error">(
    "loading"
  );
  const [loadError, setLoadError] = useState("");
  const [reloadKey, setReloadKey] = useState(0);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [websiteUrl, setWebsiteUrl] = useState("");
  const [comment, setComment] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [replyingTo, setReplyingTo] = useState<ReplyTarget | null>(null);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [formError, setFormError] = useState("");
  const [statusMessage, setStatusMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [turnstileToken, setTurnstileToken] = useState("");
  const [turnstileError, setTurnstileError] = useState("");
  const [turnstileLoading, setTurnstileLoading] = useState(false);

  const commentRef = useRef<HTMLTextAreaElement>(null);
  const turnstileContainerRef = useRef<HTMLDivElement>(null);
  const turnstileWidgetRef = useRef<string | null>(null);

  function resetTurnstile() {
    setTurnstileToken("");
    setTurnstileError("");

    if (window.turnstile && turnstileWidgetRef.current) {
      try {
        window.turnstile.reset(turnstileWidgetRef.current);
      } catch {
        // The widget can be removed already during navigation.
      }
    }
  }

  useEffect(() => {
    if (!turnstileSiteKey) {
      return;
    }

    let cancelled = false;
    setTurnstileToken("");
    setTurnstileError("");
    setTurnstileLoading(true);

    loadTurnstileScript()
      .then(() => {
        if (
          cancelled ||
          !turnstileContainerRef.current ||
          !window.turnstile
        ) {
          return;
        }

        const widgetId = window.turnstile.render(
          turnstileContainerRef.current,
          {
            sitekey: turnstileSiteKey,
            action: "comment",
            theme: colorMode === "dark" ? "dark" : "light",
            callback: (token) => {
              setTurnstileToken(token);
              setTurnstileError("");
              setErrors((current) => ({
                ...current,
                turnstile: undefined,
              }));
            },
            "expired-callback": () => {
              setTurnstileToken("");
            },
            "timeout-callback": () => {
              setTurnstileToken("");
            },
            "error-callback": () => {
              setTurnstileToken("");
              setTurnstileError(
                "Verification failed. Please try again."
              );
            },
          }
        );

        turnstileWidgetRef.current = widgetId;
        setTurnstileLoading(false);
      })
      .catch(() => {
        if (!cancelled) {
          setTurnstileLoading(false);
          setTurnstileError(
            "Unable to load verification. Please refresh the page and try again."
          );
        }
      });

    return () => {
      cancelled = true;
      if (window.turnstile && turnstileWidgetRef.current) {
        try {
          window.turnstile.remove(turnstileWidgetRef.current);
        } catch {
          // The widget can be removed already during navigation.
        }
      }
      turnstileWidgetRef.current = null;
    };
  }, [turnstileSiteKey, colorMode]);

  useEffect(() => {
    const controller = new AbortController();
    setLoadState("loading");
    setLoadError("");

    fetch(`${apiUrl}?page=${encodeURIComponent(currentPageId)}`, {
      method: "GET",
      headers: { Accept: "application/json" },
      signal: controller.signal,
    })
      .then(async (response) => {
        const data = await response.json().catch(() => ({}));
        if (!response.ok) {
          throw new Error(toErrorMessage(data?.error, "Unable to load comments."));
        }
        return data;
      })
      .then((data) => {
        setComments(Array.isArray(data.comments) ? data.comments : []);
        setLoadState("ready");
      })
      .catch((error) => {
        if (error?.name === "AbortError") {
          return;
        }
        setLoadError(error?.message || "Unable to load comments.");
        setLoadState("error");
      });

    return () => controller.abort();
  }, [apiUrl, currentPageId, reloadKey]);

  const tree = useMemo(() => buildTree(comments), [comments]);

  function handleReply(target: CommentData) {
    setReplyingTo({ id: target.id, name: target.name });
    setFormError("");
    setStatusMessage(`Replying to ${target.name}.`);

    window.requestAnimationFrame(() => {
      const textarea = commentRef.current;
      if (!textarea) {
        return;
      }
      textarea.focus();
      const reduceMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;
      textarea.scrollIntoView({
        behavior: reduceMotion ? "auto" : "smooth",
        block: "center",
      });
    });
  }

  function cancelReply() {
    setReplyingTo(null);
    setStatusMessage("Reply cancelled.");
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submitting) {
      return;
    }

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedWebsiteUrl = websiteUrl.trim();
    const trimmedComment = comment.trim();
    const nextErrors: FieldErrors = {};

    if (trimmedName.length < LIMITS.nameMin) {
      nextErrors.name = "Please enter your name.";
    } else if (trimmedName.length > LIMITS.nameMax) {
      nextErrors.name = `Name must be ${LIMITS.nameMax} characters or fewer.`;
    }

    if (!trimmedEmail) {
      nextErrors.email = "Please enter your email address.";
    } else if (
      trimmedEmail.length > LIMITS.emailMax ||
      !EMAIL_PATTERN.test(trimmedEmail)
    ) {
      nextErrors.email = "Please enter a valid email address.";
    }

    if (trimmedWebsiteUrl && !isValidWebsiteUrl(trimmedWebsiteUrl)) {
      nextErrors.websiteUrl = "Please enter a valid website URL.";
    }

    if (!trimmedComment) {
      nextErrors.comment = "Please write a comment.";
    } else if (trimmedComment.length > LIMITS.commentMax) {
      nextErrors.comment = `Comment must be ${LIMITS.commentMax} characters or fewer.`;
    }

    if (turnstileSiteKey && !turnstileToken) {
      nextErrors.turnstile = "Please complete the verification challenge.";
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      setFormError("Please check the highlighted fields.");
      setStatusMessage("Please fix the highlighted fields.");
      return;
    }

    setSubmitting(true);
    setFormError("");
    setStatusMessage("");

    try {
      const response = await fetch(apiUrl, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          pageId: currentPageId,
          parentId: replyingTo?.id ?? null,
          name: trimmedName,
          email: trimmedEmail,
          websiteUrl: trimmedWebsiteUrl || null,
          comment: trimmedComment,
          honeypot,
          turnstileToken: turnstileSiteKey ? turnstileToken : undefined,
        }),
      });

      const data = await response.json().catch(() => ({}));
      const serverFields = sanitizeFieldErrors(data?.fields);

      if (!response.ok) {
        setErrors(serverFields);
        setFormError(
          toErrorMessage(
            serverFields.parentId ?? data?.error,
            "Your comment could not be posted. Please try again."
          )
        );
        setStatusMessage("Your comment could not be posted.");
        if (turnstileSiteKey) {
          resetTurnstile();
        }
        return;
      }

      if (!isCommentData(data?.comment)) {
        setFormError(
          "Your comment was sent, but the response could not be read. Please refresh the page."
        );
        setStatusMessage("Your comment may have been posted.");
        if (turnstileSiteKey) {
          resetTurnstile();
        }
        return;
      }

      setComments((current) => [
        ...current,
        {
          ...data.comment,
          websiteUrl:
            typeof data.comment.websiteUrl === "string" &&
            data.comment.websiteUrl
              ? data.comment.websiteUrl
              : null,
        },
      ]);

      const wasReply = Boolean(replyingTo);
      setComment("");
      setWebsiteUrl("");
      setReplyingTo(null);
      setErrors({});
      setFormError("");
      setHoneypot("");
      if (turnstileSiteKey) {
        resetTurnstile();
      }
      setStatusMessage(wasReply ? "Reply posted." : "Comment posted.");
    } catch {
      setFormError("Network error. Please check your connection and try again.");
      setStatusMessage("Your comment could not be posted.");
      if (turnstileSiteKey) {
        resetTurnstile();
      }
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section
      className={styles.comments}
      id="comments"
      aria-labelledby={`${idPrefix}-title`}
    >
      <header className={styles.header}>
        <p className={styles.eyebrow}>Discussion</p>
        <h2 className={styles.title} id={`${idPrefix}-title`}>
          Comments{" "}
          <span className={styles.count} aria-label={`${comments.length} total`}>
            ({comments.length})
          </span>
        </h2>
      </header>

      {loadState === "loading" && (
        <p className={styles.state} role="status">
          Loading comments...
        </p>
      )}

      {loadState === "error" && (
        <div className={styles.state} role="alert">
          <p>{loadError}</p>
          <button
            type="button"
            className={styles.retryButton}
            onClick={() => setReloadKey((key) => key + 1)}
          >
            Try again
          </button>
        </div>
      )}

      {loadState === "ready" && comments.length === 0 && (
        <p className={styles.state}>
          No comments yet. Start the conversation.
        </p>
      )}

      {comments.length > 0 && loadState === "ready" && tree.length > 0 && (
        <ol className={styles.list}>
          {tree.map((comment) => (
            <CommentItem
              key={comment.id}
              comment={comment}
              depth={0}
              onReply={handleReply}
            />
          ))}
        </ol>
      )}

      <form
        className={styles.form}
        onSubmit={handleSubmit}
        noValidate
        aria-busy={submitting}
      >
        <div className={styles.formHeader}>
          <h3 className={styles.formTitle}>
            {replyingTo ? `Reply to ${replyingTo.name}` : "Leave a comment"}
          </h3>
          {replyingTo && (
            <button
              type="button"
              className={styles.cancelReply}
              onClick={cancelReply}
            >
              Cancel reply
            </button>
          )}
        </div>

        {replyingTo && (
          <p className={styles.replyBanner}>
            Replying to <strong>{replyingTo.name}</strong>
          </p>
        )}

        <div className={styles.fields}>
          <div className={styles.field}>
            <label className={styles.label} htmlFor={`${idPrefix}-name`}>
              Name
            </label>
            <input
              id={`${idPrefix}-name`}
              className={styles.input}
              name="name"
              type="text"
              autoComplete="name"
              required
              maxLength={LIMITS.nameMax}
              value={name}
              onChange={(event) => {
                setName(event.target.value);
                if (errors.name) {
                  setErrors((current) => ({ ...current, name: undefined }));
                }
              }}
              aria-invalid={errors.name ? true : undefined}
              aria-describedby={
                errors.name ? `${idPrefix}-name-error` : undefined
              }
            />
            {errors.name && (
              <p className={styles.fieldError} id={`${idPrefix}-name-error`}>
                {errors.name}
              </p>
            )}
          </div>

          <div className={styles.field}>
            <div className={styles.labelRow}>
              <label className={styles.label} htmlFor={`${idPrefix}-email`}>
                Email
              </label>
              <span className={styles.hint} id={`${idPrefix}-email-hint`}>
                Used for your Gravatar, never published
              </span>
            </div>
            <input
              id={`${idPrefix}-email`}
              className={styles.input}
              name="email"
              type="email"
              inputMode="email"
              autoComplete="email"
              required
              maxLength={LIMITS.emailMax}
              value={email}
              onChange={(event) => {
                setEmail(event.target.value);
                if (errors.email) {
                  setErrors((current) => ({ ...current, email: undefined }));
                }
              }}
              aria-invalid={errors.email ? true : undefined}
              aria-describedby={[
                `${idPrefix}-email-hint`,
                errors.email ? `${idPrefix}-email-error` : null,
              ]
                .filter(Boolean)
                .join(" ")}
            />
            {errors.email && (
              <p className={styles.fieldError} id={`${idPrefix}-email-error`}>
                {errors.email}
              </p>
            )}
          </div>

          <div className={`${styles.field} ${styles.fieldWide}`}>
            <div className={styles.labelRow}>
              <label className={styles.label} htmlFor={`${idPrefix}-website-url`}>
                Website
              </label>
              <span className={styles.hint} id={`${idPrefix}-website-url-hint`}>
                Optional, links your name to your site
              </span>
            </div>
            <input
              id={`${idPrefix}-website-url`}
              className={styles.input}
              name="websiteUrl"
              type="text"
              inputMode="url"
              autoComplete="url"
              maxLength={LIMITS.websiteUrlMax}
              placeholder="https://example.com"
              value={websiteUrl}
              onChange={(event) => {
                setWebsiteUrl(event.target.value);
                if (errors.websiteUrl) {
                  setErrors((current) => ({
                    ...current,
                    websiteUrl: undefined,
                  }));
                }
              }}
              aria-invalid={errors.websiteUrl ? true : undefined}
              aria-describedby={[
                `${idPrefix}-website-url-hint`,
                errors.websiteUrl ? `${idPrefix}-website-url-error` : null,
              ]
                .filter(Boolean)
                .join(" ")}
            />
            {errors.websiteUrl && (
              <p
                className={styles.fieldError}
                id={`${idPrefix}-website-url-error`}
              >
                {errors.websiteUrl}
              </p>
            )}
          </div>

          <div className={`${styles.field} ${styles.fieldWide}`}>
            <div className={styles.labelRow}>
              <label className={styles.label} htmlFor={`${idPrefix}-comment`}>
                Comment
              </label>
              <span className={styles.counter} aria-hidden="true">
                {comment.length}/{LIMITS.commentMax}
              </span>
            </div>
            <textarea
              ref={commentRef}
              id={`${idPrefix}-comment`}
              className={`${styles.input} ${styles.textarea}`}
              name="comment"
              rows={5}
              required
              maxLength={LIMITS.commentMax}
              value={comment}
              onChange={(event) => {
                setComment(event.target.value);
                if (errors.comment) {
                  setErrors((current) => ({ ...current, comment: undefined }));
                }
              }}
              aria-invalid={errors.comment ? true : undefined}
              aria-describedby={
                errors.comment ? `${idPrefix}-comment-error` : undefined
              }
            />
            {errors.comment && (
              <p className={styles.fieldError} id={`${idPrefix}-comment-error`}>
                {errors.comment}
              </p>
            )}
          </div>
        </div>

        {turnstileSiteKey && (
          <div className={styles.turnstileField}>
            <p className={styles.turnstileLabel}>Verification</p>
            <div
              ref={turnstileContainerRef}
              className={styles.turnstileWidget}
            />
            {turnstileLoading && (
              <p className={styles.turnstileHint} role="status">
                Loading verification...
              </p>
            )}
            {(errors.turnstile || turnstileError) && (
              <p className={styles.fieldError} role="alert">
                {errors.turnstile || turnstileError}
              </p>
            )}
          </div>
        )}

        <div className={styles.honeypot} aria-hidden="true">
          <label htmlFor={`${idPrefix}-honeypot`}>
            Leave this field empty
          </label>
          <input
            id={`${idPrefix}-honeypot`}
            name="honeypot"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={honeypot}
            onChange={(event) => setHoneypot(event.target.value)}
          />
        </div>

        {formError && (
          <p className={styles.formError} role="alert">
            {formError}
          </p>
        )}

        <div className={styles.formFooter}>
          <p className={styles.note}>
            Comments are published right away. Please keep it kind and on topic.
          </p>
          <button
            type="submit"
            className={styles.submitButton}
            disabled={submitting}
          >
            {submitting
              ? "Posting..."
              : replyingTo
                ? "Post reply"
                : "Post comment"}
          </button>
        </div>
      </form>

      <p className={styles.srOnly} role="status" aria-live="polite">
        {statusMessage}
      </p>
    </section>
  );
}
