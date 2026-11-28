import { NextResponse } from "next/server";
import { deliverLead } from "@/lib/deliver-lead";
import { NEWSLETTER_SOURCES, cleanExtras, looksLikeBot, type NewsletterSource } from "@/lib/lead-fields";

const EMAIL_LIMIT = 254;
const NAME_LIMIT = 100;

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);

  if (!body || typeof body.email !== "string" || !body.email.includes("@")) {
    return NextResponse.json({ error: "A valid email is required." }, { status: 400 });
  }

  // Honeypot filled in, or sent within 2 seconds of the form loading: a bot.
  // It gets a fake success and nothing is delivered.
  if (looksLikeBot(body)) {
    return NextResponse.json({ ok: true });
  }

  const email = body.email.trim().toLowerCase();
  const name = typeof body.name === "string" ? body.name.trim() : "";

  if (email.length > EMAIL_LIMIT) {
    return NextResponse.json({ error: "That email is too long." }, { status: 400 });
  }
  if (name.length > NAME_LIMIT) {
    return NextResponse.json({ error: "That name is too long." }, { status: 400 });
  }

  // Which signup box it came from. Unknown values fall back to the footer.
  const source: NewsletterSource = NEWSLETTER_SOURCES.includes(body.source)
    ? body.source
    : "newsletter-footer";

  const { ok } = await deliverLead({
    type: "newsletter",
    name: name || undefined,
    email,
    source,
    ...cleanExtras(body, "newsletter"),
  });

  if (!ok) {
    return NextResponse.json({ error: "Couldn't subscribe. Please try again." }, { status: 500 });
  }

  return NextResponse.json({ ok: true });
}
