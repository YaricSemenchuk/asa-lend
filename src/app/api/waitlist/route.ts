import { NextResponse } from "next/server";
import { EMAIL } from "@/lib/email";
import { deliver, rateLimited } from "@/lib/inbox";

export async function POST(request: Request) {
  if (rateLimited("waitlist", request)) {
    return NextResponse.json({ error: "rate_limited" }, { status: 429 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "bad_json" }, { status: 400 });
  }

  const { email, locale } = (body ?? {}) as { email?: string; locale?: string };

  if (typeof email !== "string" || !EMAIL.test(email) || email.length > 254) {
    return NextResponse.json({ error: "bad_email" }, { status: 400 });
  }

  const entry = {
    email: email.toLowerCase(),
    locale: typeof locale === "string" ? locale : "en",
    at: new Date().toISOString(),
  };

  try {
    const delivered = await deliver({
      to: process.env.WAITLIST_TO,
      subject: `Wait list: ${entry.email}`,
      text: `${entry.email}\nlocale: ${entry.locale}\nat: ${entry.at}`,
    });
    // Not wired to a destination yet — accept and record, do not pretend to send.
    if (!delivered) console.info("[waitlist] no delivery configured, entry:", entry);
    return NextResponse.json({ ok: true, delivered });
  } catch (err) {
    console.error("[waitlist] delivery failed", err);
    return NextResponse.json({ error: "delivery_failed" }, { status: 502 });
  }
}
