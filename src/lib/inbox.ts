/** Server side of the two forms: the wait list and "Book a demo". */

export const EMAIL = /^[^@\s]+@[^@\s.]+\.[^@\s]+$/;

/** Crude per-instance throttle. Swap for a shared store when this scales out. */
const seen = new Map<string, number>();
const WINDOW_MS = 60_000;
const MAX_PER_WINDOW = 5;

/** `form` keeps the two counters apart. */
export function rateLimited(form: string, request: Request) {
  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
  const now = Date.now();
  for (const [key, at] of seen) if (now - at > WINDOW_MS) seen.delete(key);
  const prefix = `${form}|${ip}|`;
  const hits = [...seen.keys()].filter((k) => k.startsWith(prefix)).length;
  if (hits >= MAX_PER_WINDOW) return true;
  seen.set(`${prefix}${now}|${hits}`, now);
  return false;
}

/**
 * Mails one submission through Resend. Returns false when there is nowhere to
 * send it yet, so the caller can record it instead of pretending; throws when
 * the delivery itself fails.
 */
export async function deliver({
  to,
  subject,
  text,
  replyTo,
}: {
  to: string | undefined;
  subject: string;
  text: string;
  replyTo?: string;
}) {
  const key = process.env.RESEND_API_KEY;
  if (!key || !to) return false;

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      authorization: `Bearer ${key}`,
      "content-type": "application/json",
    },
    body: JSON.stringify({
      from: "Promobile <hello@promobile.app>",
      to,
      subject,
      text,
      ...(replyTo ? { reply_to: replyTo } : {}),
    }),
  });
  if (!res.ok) throw new Error(`resend ${res.status}`);
  return true;
}
