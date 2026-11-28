import { NextResponse } from "next/server";
import { deliverLead } from "@/lib/deliver-lead";

const EMAIL_LIMIT = 254;

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);

  if (!body || typeof body.email !== "string" || !body.email.includes("@")) {
    return NextResponse.json({ error: "A valid email is required." }, { status: 400 });
  }

  // Hidden honeypot field: real visitors never fill this in. A bot that does
  // gets a fake success with no further processing.
  if (typeof body.website === "string" && body.website.trim() !== "") {
    return NextResponse.json({ ok: true });
  }

  const email = body.email.trim().toLowerCase();

  if (email.length > EMAIL_LIMIT) {
    return NextResponse.json({ error: "That email is too long." }, { status: 400 });
  }

  const { ok } = await deliverLead({
    type: "newsletter",
    email,
    source: "newsletter-footer",
  });

  if (!ok) {
    return NextResponse.json({ error: "Couldn't subscribe. Please try again." }, { status: 500 });
  }

  return NextResponse.json({ ok: true });
}
