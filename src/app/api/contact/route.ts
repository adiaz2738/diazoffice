import { NextResponse } from "next/server";
import { deliverLead } from "@/lib/deliver-lead";

const LIMITS = { name: 100, email: 254, phone: 40, message: 5000 };

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);

  if (!body || typeof body.name !== "string" || typeof body.email !== "string" || typeof body.message !== "string") {
    return NextResponse.json({ error: "Missing required fields." }, { status: 400 });
  }

  // Hidden honeypot field: real visitors never fill this in. A bot that does
  // gets a fake success with no further processing.
  if (typeof body.website === "string" && body.website.trim() !== "") {
    return NextResponse.json({ ok: true });
  }

  const name = body.name.trim();
  const email = body.email.trim();
  const phone = typeof body.phone === "string" ? body.phone.trim() : "";
  const message = body.message.trim();

  if (!name || !email || !message) {
    return NextResponse.json({ error: "Name, email, and message are required." }, { status: 400 });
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
    message,
    source: "contact-form",
  });

  if (!ok) {
    return NextResponse.json(
      { error: "Couldn't save your message. Please try again or email directly." },
      { status: 500 }
    );
  }

  return NextResponse.json({ ok: true });
}
