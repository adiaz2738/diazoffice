# Email templates for DashTrackr

The HTML emails Anthony sends from DashTrackr. The rules for designing one are DashTrackr's: `docs/diazoffice/email-templates.md` in the production-tracker repo. This file lists what exists here.

Each template has an English and a Spanish file in `public/email/`, linked as `https://www.diazoffice.com/email/<file>`. Every one opens with the greeting and `{{message}}` (his note, where a listing link or a one-off line goes), then the design, then fixed closing lines. DashTrackr adds the signature at the end.

## The templates

| Template | Files | Subject (EN / ES) | Extra blanks | `?src=` | When |
|---|---|---|---|---|---|
| Road to Keys | `road-to-keys-en.html`, `-es` | The home buying roadmap / La hoja de ruta para comprar casa | none | `email-road-to-keys` | Buyer leads: after an open house or first call. Also sends itself on day 1 of the First-Time Buyer sequence |
| Road to Keys, full | `road-to-keys-full-en.html`, `-es` | Your roadmap, with escrow day by day / Su hoja de ruta, con el escrow día a día | none | `email-road-to-keys-full` | Around the buyer consult |
| Road to Sold | `road-to-sold-en.html`, `-es` | The home selling roadmap / La hoja de ruta para vender su casa | none | `email-road-to-sold` | Seller leads and neighbors thinking about selling |
| Road to Sold, full | `road-to-sold-full-en.html`, `-es` | Your selling roadmap, with escrow day by day / Su hoja de ruta para vender, con el escrow día a día | none | `email-road-to-sold-full` | Around the listing appointments |
| 30-day marketing plan | `30-day-marketing-plan-en.html`, `-es` | Your 30-day marketing plan / Su plan de mercadeo de 30 días | none | `email-30-day-plan` | After the second listing appointment, or when a seller asks how the home will be marketed |
| Net sheet guide | `net-sheet-guide-en.html`, `-es` | Your net sheet, line by line / Su estimado neto, línea por línea | none | `email-net-sheet-guide` | With or right after the net sheets. The guide explains the lines; the numbers stay on the net sheet itself |
| Your escrow plan | `escrow-plan-en.html`, `-es` | What to expect once your offer is accepted / Qué esperar cuando acepten su oferta | none | `email-escrow-plan` | Buyer, while writing an offer, or just before the offer meeting so they have a copy. Goes out blank on purpose: he fills in the dates with them from the offer. Once in escrow, the TC's timeline is their working copy |
| Moving in | `moving-in-en.html`, `-es` | Setting up your new home / Cómo instalarse en su nueva casa | none | `email-moving-in` (no site link yet) | Buyer, 1 to 2 weeks before closing |

None of these use blanks beyond the name and his note. DashTrackr won't send while a blank is empty, so add one only if it's needed every time, and keep client details out of this repo.

Road to Keys also sends itself as day 1 of DashTrackr's First-Time Buyer sequence (EN and ES), so a change to it reaches that sequence once it's reloaded there. The rest are sent one at a time when the moment comes; any new sequence use is decided on the DashTrackr side.

## Left out on purpose

- The homebuyer and seller packets: too long for an email.
- Liquidated damages and mediation vs. arbitration: C.A.R.'s text, so it isn't posted on this site. Road to Keys, full covers both in his own words.
- First 3 Steps and the buying process cheat sheet: older handouts that Road to Keys replaced.
- Price range summary and the net-at-a-glance page: numbers for one client's home.
- 10 Things You Love, the walkthrough sheet and guide, home photo preparation: worksheets and a sheet from another agent.
- The vendor page of the moving-in guide: vendor names stay off this site. The email offers to send his list on request.

## Changing a template

Wording for the roadmaps comes from `src/lib/buyer-roadmap-data.ts` and `src/lib/seller-roadmap-data.ts`, so the page and the email stay the same. The other templates keep their words in `scripts/email/templates.py`, copied from the handouts. To rebuild, from the repo root (needs Python 3 and Node):

```
python scripts/email/templates.py              # all templates
python scripts/email/templates.py moving-in    # only names containing "moving-in"
```

Then check it at phone width, commit, and tell Anthony to load the changed template again in DashTrackr (DashTrackr keeps its own copy).
