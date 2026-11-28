# Lead forms (contact + newsletter)

Both forms on the site — the contact form at `/contact` and the newsletter
signup in the footer — submit to their own API route, which hands the lead to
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

## Field limits

Enforced server-side (and mirrored as `maxLength` on the inputs for UX):

| Field   | Limit        |
| ------- | ------------ |
| name    | 100 chars    |
| email   | 254 chars    |
| phone   | 40 chars     |
| message | 5,000 chars  |

The newsletter form only collects `email`, so only the 254-char limit
applies there.

## Payload shape

This is the shape passed to `deliverLead()`, and also what gets POSTed to
`CONTACT_WEBHOOK_URL` as JSON (fields that don't apply to a given form are
left out of the object entirely, not sent as `null`):

```ts
type LeadPayload = {
  type: "contact" | "newsletter";
  name?: string;       // contact only
  email: string;
  phone?: string;       // contact only, omitted if left blank
  message?: string;     // contact only
  source: string;       // "contact-form" or "newsletter-footer"
  submittedAt: string;  // ISO 8601, set server-side
};
```

**Contact form example:**

```json
{
  "type": "contact",
  "name": "Jane Buyer",
  "email": "jane@example.com",
  "phone": "831-555-0100",
  "message": "Interested in touring a home in Pacific Grove this weekend.",
  "source": "contact-form",
  "submittedAt": "2026-11-28T18:04:12.000Z"
}
```

**Newsletter example** (no `name`, `phone`, or `message` keys at all):

```json
{
  "type": "newsletter",
  "email": "jane@example.com",
  "source": "newsletter-footer",
  "submittedAt": "2026-11-28T18:04:12.000Z"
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
