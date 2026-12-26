# Diazoffice and DashTrackr

Start here for anything that touches DashTrackr, Anthony's production tracker and CRM (dashtrackr.com). They are separate apps that work together: this site brings people in and makes the designs, DashTrackr keeps the contacts and sends the email.

DashTrackr's code and notes are in the private repo `adiaz2738/production-tracker`. On Anthony's PC it sits next to this one, in the `production-tracker` folder. Read its `AGENTS.md` first, then `docs/diazoffice/README.md` there. Read only: do not change that repo from here unless Anthony asks.

## Open the right file

| If the task is about | Open |
|---|---|
| The contact and newsletter forms, visit counts, and what they send | `docs/lead-forms.md` here |
| Designing an email that DashTrackr will send | `docs/diazoffice/email-templates.md` in DashTrackr |
| The email templates that exist, when each is sent, and how to rebuild them | `email-templates.md` here |
| `?src=` codes on QR codes, social links and emails | `docs/diazoffice/campaign-codes.md` in DashTrackr |
| What DashTrackr is waiting on from this site | `docs/diazoffice/needs.md` in DashTrackr |
| What this site is waiting on from DashTrackr | `needs.md` here |

## What this repo holds for DashTrackr

| What | Where |
|---|---|
| Form fields, allowed values and delivery | `src/lib/lead-fields.ts`, `src/lib/deliver-lead.ts` |
| Visit ping | `src/components/visit-ping.tsx`, `src/app/api/visit/route.ts` |
| Email signature page | `public/email/anthony-diaz-email-signature-hosted.html` |
| HTML email templates | `public/email/<name>-<en or es>.html`, opens at `https://www.diazoffice.com/email/<name>-<en or es>.html`. Built by `scripts/email/templates.py`; list in `email-templates.md` |
| Images used in emails | `public/email/`, with a version in the name, such as `headshot-v1.png` |

## Working rules

- Each fact has one home. Link to DashTrackr's file instead of copying it here.
- Read both `needs.md` files before work that touches both apps.
- Before changing a form field, a `source` value, a code format or the visit ping, check DashTrackr's `docs/diazoffice/README.md`. DashTrackr has to be ready first, or data is dropped without an error on the page.
- Never change or delete an image already used in an email. Sent emails load it from this site. Add a new version with a new file name.
- DashTrackr saves a copy of a template or signature. After changing one, tell Anthony it has to be loaded again there.
- Files in `public/` are open to anyone with the link. Put `<meta name="robots" content="noindex">` in the head of email pages, and never a client's name or details.
- This repo is public. No client names, keys, webhook addresses or security notes in it.
