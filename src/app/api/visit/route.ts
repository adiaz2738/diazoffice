import { NextResponse } from "next/server";
import { cleanCampaign } from "@/lib/lead-fields";

// Count-only visit ping. The browser sends one per visit (components/visit-ping.tsx) with
// the visit's ?src= campaign code, if any. It is passed on to DashTrackr's lead webhook
// as { type: "visit", campaign } so the CRM can count site visits and QR scans
// (codes that start with "qr"). Nothing else is sent: no IP, page, cookie or name.
// Always answers 204, so the browser never retries and a failure never shows.
const BOT_RE = /bot|crawl|spider|slurp|preview|facebookexternalhit|headless|lighthouse/i;

export async function POST(request: Request) {
  const url = process.env.CONTACT_WEBHOOK_URL;
  const secret = process.env.CONTACT_WEBHOOK_SECRET;
  const ua = request.headers.get("user-agent") ?? "";
  if (!url || !secret || !ua || BOT_RE.test(ua)) return new NextResponse(null, { status: 204 });

  const body = await request.json().catch(() => null);
  const campaign = cleanCampaign(body && typeof body === "object" ? body.campaign : undefined);

  try {
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-webhook-secret": secret },
      body: JSON.stringify({ type: "visit", ...(campaign && { campaign }) }),
    });
    if (!res.ok) console.error(`visit: webhook POST responded with ${res.status}`);
  } catch (err) {
    console.error("visit: webhook POST failed:", err instanceof Error ? err.message : err);
  }
  return new NextResponse(null, { status: 204 });
}
