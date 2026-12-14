import { NextResponse } from "next/server";
import { EMAIL } from "@/lib/email";
import { deliver, rateLimited } from "@/lib/inbox";

const FIELDS = ["name", "email", "company", "role", "category", "spend"] as const;
type Field = (typeof FIELDS)[number];

/** What "Talk to sales" on the pricing page asks for; it names itself in `source`. */
const SALES_FIELDS: readonly Field[] = ["name", "email", "company"];

const MAX_LENGTH = 254;

/** One line, trimmed: the values end up in a mail subject and body. */
const clean = (value: unknown) =>
  typeof value === "string" ? value.replace(/\s+/g, " ").trim() : "";

export async function POST(request: Request) {
  if (rateLimited("demo", request)) {
    return NextResponse.json({ error: "rate_limited" }, { status: 429 });
  }

  let body: Record<string, unknown>;
  try {
    body = ((await request.json()) ?? {}) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ error: "bad_json" }, { status: 400 });
  }

  const entry = Object.fromEntries(
    FIELDS.map((field) => [field, clean(body[field])]),
  ) as Record<Field, string>;

  const source = clean(body.source).slice(0, MAX_LENGTH);
  const bad = (source ? SALES_FIELDS : FIELDS).filter((f) => !entry[f] || entry[f].length > MAX_LENGTH);
  if (!bad.includes("email") && !EMAIL.test(entry.email)) bad.push("email");
  if (bad.length) {
    return NextResponse.json({ error: "bad_fields", fields: bad }, { status: 400 });
  }
  if (body.consent !== true) {
    return NextResponse.json({ error: "no_consent" }, { status: 400 });
  }

  const locale = clean(body.locale) || "en";
  const at = new Date().toISOString();

  try {
    const delivered = await deliver({
      to: process.env.DEMO_TO || process.env.WAITLIST_TO,
      replyTo: entry.email,
      subject: `${source || "Demo request"}: ${entry.company}`,
      text: [
        `Name: ${entry.name}`,
        `Email: ${entry.email}`,
        `Company: ${entry.company}`,
        ...(source
          ? []
          : [
              `Job title: ${entry.role}`,
              `App category: ${entry.category}`,
              `Monthly Apple Ads spend: ${entry.spend}`,
            ]),
        `Locale: ${locale}`,
        `At: ${at}`,
      ].join("\n"),
    });
    // Not wired to a destination yet — accept and record, do not pretend to send.
    if (!delivered) {
      console.info("[demo] no delivery configured, entry:", { ...entry, source, locale, at });
    }
    return NextResponse.json({ ok: true, delivered });
  } catch (err) {
    console.error("[demo] delivery failed", err);
    return NextResponse.json({ error: "delivery_failed" }, { status: 502 });
  }
}
