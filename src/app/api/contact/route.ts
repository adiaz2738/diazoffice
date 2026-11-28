import { NextResponse } from "next/server";
import { deliverLead } from "@/lib/deliver-lead";
import { cleanExtras, looksLikeBot } from "@/lib/lead-fields";

const LIMITS = { name: 100, email: 254, phone: 40, message: 5000 };

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);

  if (!body || typeof body.name !== "string" || typeof body.email !== "string") {
    return NextResponse.json({ error: "Missing required fields." }, { status: 400 });
  }

  // Honeypot filled in, or sent within 2 seconds of the form loading: a bot.
  // It gets a fake success and nothing is delivered.
  if (looksLikeBot(body)) {
    return NextResponse.json({ ok: true });
  }

  const name = body.name.trim();
  const email = body.email.trim();
  const phone = typeof body.phone === "string" ? body.phone.trim() : "";
  const message = typeof body.message === "string" ? body.message.trim() : "";

  if (!name || !email.includes("@")) {
    return NextResponse.json({ error: "Name and a valid email are required." }, { status: 400 });
  }

  if (
    name.length > LIMITS.name ||
    email.length > LIMITS.email ||
    phone.length > LIMITS.phone ||
    message.length > LIMITS.message
  ) {
    return NextResponse.json({ error: "One of the fields is too long." }, { status: 400 });
  }

  const { ok } = await deliverLead({
    type: "contact",
    name,
    email,
    phone: phone || undefined,
    message: message || undefined,
    source: "contact-form",
    ...cleanExtras(body, "contact"),
  });

  if (!ok) {
    return NextResponse.json(
      { error: "Couldn't save your message. Please try again or email directly." },
      { status: 500 }
    );
  }

  return NextResponse.json({ ok: true });
}
