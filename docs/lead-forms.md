# Lead forms (contact + newsletter)

The forms on the site (the contact form at `/contact` and `/es/contacto`, the
newsletter signup in the footer, and the "Not ready to talk yet?" signup on the
contact page) submit to their own API route, which hands the lead to
a single shared helper: `src/lib/deliver-lead.ts`. That helper delivers the
lead to whichever target(s) are configured and never fails silently.

## How it works

```
ContactForm / NewsletterForm (client)
  -> POST /api/contact or /api/newsletter
  -> validates input, checks the honeypot
  -> deliverLead({ ... })
       -> Supabase insert, if NEXT_PUBLIC_SUPABASE_URL + NEXT_PUBLIC_SUPABASE_ANON_KEY are set
       -> POST to CONTACT_WEBHOOK_URL, if set
  -> ok: true if at least one configured target succeeded
```

- If **neither** target is configured, the route returns a 500 and the
  generic error message. There's no "pretend it worked" fallback.
- If **both** are configured, both are attempted; the request only fails if
  *all* configured targets fail. Each failure is logged server-side
  (`console.error`) with which step failed, so Vercel's function logs tell
  you exactly where to look.
- A duplicate newsletter signup (Supabase error code `23505`, unique
  constraint on `email`) counts as a success, not a failure.

## The honeypot

Both forms carry a hidden input named `website`. Real visitors never see or
fill it in (it's visually hidden and has `tabIndex={-1}`); a bot that fills in
every field it can find will fill this one too. If the submitted value is
non-empty, the route returns `{ ok: true }` immediately and does nothing
else — no validation, no delivery, no log. This is intentional: don't let a
bot learn its submission was rejected.

**Minimum fill time.** Each form records when it first rendered and sends the
elapsed time as `fillMs`. Anything under 2 seconds is treated exactly like the
honeypot. A request with no `fillMs` (like the curl tests below) is not
blocked. `fillMs` and `website` are never forwarded.

## Field limits

Enforced server-side (and mirrored as `maxLength` on the inputs for UX):

| Field   | Limit        |
| ------- | ------------ |
| name    | 100 chars    |
| email   | 254 chars    |
| phone   | 40 chars     |
| message | 5,000 chars (optional) |
| page    | 200 chars, path only |
| campaign | 60 chars, letters, digits, `-` and `_` |

Contact requires `name` and `email`; phone, timeframe and message are optional.
The newsletter form requires `email`; first name (100 chars) is optional.

## Payload shape

This is the shape passed to `deliverLead()`, and also what gets POSTed to
`CONTACT_WEBHOOK_URL` as JSON (fields that don't apply to a given form are
left out of the object entirely, not sent as `null`):

```ts
type LeadPayload = {
  type: "contact" | "newsletter";
  name?: string;        // contact: required. newsletter: optional first name
  email: string;
  phone?: string;       // contact only, omitted if left blank
  message?: string;     // contact only, omitted if left blank
  source: string;       // "contact-form", "newsletter-footer" or "newsletter-contact"
  submittedAt: string;  // ISO 8601, set server-side

  // Optional, sent only when they have a value
  interests?: Array<"buying" | "selling" | "relocating" | "investing" | "exploring">; // contact
  timeframe?: "0-3" | "3-6" | "6-12" | "exploring";  // contact, months until they plan to move
  newsletterOptIn?: true;                             // contact, only when the box is checked
  newsletterTopics?: Array<"market_updates" | "blog" | "listings">; // newsletter
  lang?: "en" | "es";   // language of the page the form was on
  page?: string;        // path the form was sent from, e.g. "/es/contacto"
  campaign?: string;    // from ?src= or ?utm_campaign= on the first page of the visit, lowercase
};
```

Allowed values live in `src/lib/lead-fields.ts`, which both the forms and the
API routes use. Values that aren't on those lists are dropped on the server and
never forwarded. To add a new signup box, add its `source` value there.

**Campaign codes.** QR codes and social links point at any page with
`?src=<code>`, e.g. `diazoffice.com/?src=qr-oh-1205`. The footer form (on every
page) saves the first code of the visit in `sessionStorage`, so it is still
attached when the visitor signs up or sends the contact form on a later page.

**Contact form example:**

```json
{
  "type": "contact",
  "name": "Jane Buyer",
  "email": "jane@example.com",
  "phone": "831-555-0100",
  "message": "Interested in touring a home in Pacific Grove this weekend.",
  "source": "contact-form",
  "submittedAt": "2026-11-28T18:04:12.000Z",
  "interests": ["buying", "relocating"],
  "timeframe": "3-6",
  "newsletterOptIn": true,
  "lang": "en",
  "page": "/contact",
  "campaign": "qr-oh-1205"
}
```

**Newsletter example** (no `phone` or `message` keys at all):

```json
{
  "type": "newsletter",
  "name": "Jane",
  "email": "jane@example.com",
  "source": "newsletter-footer",
  "submittedAt": "2026-11-28T18:04:12.000Z",
  "newsletterTopics": ["market_updates", "blog"],
  "lang": "en",
  "page": "/blog/history-of-moss-landing"
}
```

## Environment variables

Set these in `.env.local` (and in Vercel's project settings for production).
Both are optional and independent of the Supabase variables — you can run
Supabase only, the webhook only, or both at once.

| Variable                 | Required? | Purpose                                                                        |
| ------------------------- | --------- | ------------------------------------------------------------------------------- |
| `CONTACT_WEBHOOK_URL`     | No        | If set, every lead is also POSTed here as JSON.                                |
| `CONTACT_WEBHOOK_SECRET`  | No        | If set, sent as the `x-webhook-secret` header on every webhook POST, so your CRM endpoint can verify the request actually came from this site. |

See `.env.example` for the full list including the Supabase variables.

## Testing with curl

With the dev server running (`npm run dev`), hit the routes directly:

**Contact form:**

```bash
curl -i -X POST http://localhost:3000/api/contact \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test User",
    "email": "test@example.com",
    "phone": "831-555-0100",
    "message": "This is a test submission."
  }'
```

**Newsletter:**

```bash
curl -i -X POST http://localhost:3000/api/newsletter \
  -H "Content-Type: application/json" \
  -d '{ "email": "test@example.com" }'
```

**Honeypot check** (should return `{"ok":true}` without actually delivering
anywhere — check your logs/Supabase table to confirm nothing was written):

```bash
curl -i -X POST http://localhost:3000/api/contact \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Bot",
    "email": "bot@example.com",
    "message": "spam",
    "website": "http://spam.example"
  }'
```

**No target configured:** with both Supabase env vars and
`CONTACT_WEBHOOK_URL` unset, the routes above should return a 500 with
`{"error": "..."}` — that's the intended behavior, not a bug.

Only test against `localhost`. Don't POST test data at a real
`CONTACT_WEBHOOK_URL` or a production Supabase project unless you intend to
actually create that row/delivery.

## Visit counts (DashTrackr analytics)

On the first page of each visit (one per browser tab session), `components/visit-ping.tsx`
sends `{ campaign? }` to `/api/visit`, which passes `{ "type": "visit", "campaign": "qr-oh-1205" }`
to the same `CONTACT_WEBHOOK_URL` with the same secret. DashTrackr counts visits per day and
campaign code; codes that start with `qr` are QR scans. Nothing else is sent: no IP, page,
cookie, name or email. Known bots are skipped, and the route always answers 204.
