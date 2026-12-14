# Context: Anthony Diaz Realty Site

Read this before making non-trivial changes. Keep it updated as decisions change —
it's the source of truth for a Claude Code session that doesn't have this chat history.

## What this is

A content-first website for Anthony Diaz's real estate business in Monterey County.
The draw is local history content (blog + eventually YouTube), with real estate
woven in — not the other way around. Real estate lead gen matters, but it rides on
the back of "this guy actually knows the county," not banner ads.

## Goals, in order

1. Ship a real, working v1: home, blog, buyer's guide, neighborhoods map, videos,
   about, contact. All wired up, nothing fake.
2. Make publishing a blog post as low-friction as possible (write MDX file, commit,
   done) so this survives contact with a busy, easily-distracted schedule.
3. SEO: rank for both real-estate-intent searches ("Monterey County real estate
   agent") and town-history-intent searches ("history of Moss Landing"). The
   history content is the SEO wedge — there's less competition there than in real
   estate SEO generally.
4. Eventually: real MLS/IDX listings, more video content, possibly a Supabase-backed
   CMS if the MDX workflow becomes a bottleneck.

## Who this is for

- Homebuyers/sellers in Monterey, Santa Cruz, and San Benito counties.
- Locals and history-curious people searching town-specific questions who may
  become future clients or referrals even if they never buy/sell right away.

## Non-goals (v1)

- No real IDX/MLS integration yet (placeholder page only — needs MLS licensing).
- No comments on blog posts.
- No user accounts / login.
- No admin dashboard — publishing is git-based.
- No second typeface, no dark mode toggle, no animation-heavy interactions.

## Stack

- **Framework:** Next.js 16 (App Router, TypeScript, Turbopack). Note: `params`
  and `searchParams` in pages are async (`Promise<...>`) — this is a Next 15/16
  behavior, don't write them as sync props.
- **Styling:** Tailwind CSS v4 (CSS-based config via `@theme inline` in
  `src/app/globals.css` — there is no `tailwind.config.js`).
- **Content:** MDX files in `src/content/posts/`, parsed with `gray-matter`,
  rendered with `next-mdx-remote/rsc`.
- **Backend:** Supabase — currently only used for two tables: `contact_submissions`
  and `newsletter_subscribers`. Schema lives in `supabase/schema.sql`.
- **Map:** `react-leaflet` + `leaflet`, free CartoDB light basemap tiles (no API
  key required, no billing risk).
- **Deployment:** Vercel.
- **Icons:** `lucide-react`.

## Content model

Blog posts are MDX files at `src/content/posts/<slug>.mdx`. Frontmatter shape is
defined in `src/types/post.ts`:

```
title, excerpt, date (ISO), category (history | real-estate | buyers-guide),
coverImage?, seoDescription?, status (draft | published), sources? (string[])
```

- `status: "draft"` posts are visible when running `npm run dev` locally, but are
  excluded from the production build, blog listings, and the sitemap. Flip to
  `"published"` when it's ready to go live.
- Use `src/content/posts/_TEMPLATE.mdx` as the starting point for a new post
  (filenames starting with `_` are ignored by the post loader).
- The three sample posts shipped in v1 (Stokes Adobe, Moss Landing, Ohlone in the
  Salinas Valley) are **structural templates only** — every historical claim in
  them is a bracketed placeholder. They exist to show the format and to hold a
  content slot, not as ready copy. Do not publish them as-is.
- `category` also powers the Buyer's Guide hub page, which pulls in every post
  tagged `buyers-guide` — so writing a "how to make an offer in a multi-offer
  market" post as a normal blog post with that category is enough to have it show
  up there too. No separate content system needed.

## Spanish (/es/)

- Spanish MDX lives in `src/content/es/posts/<spanish-slug>.mdx`: same frontmatter as English
  plus `translationOf: "<english-slug>"`. Same status rules (only `published` ships).
- Routes: `/es`, `/es/guia-del-comprador[/slug]`, `/es/guia-del-vendedor[/slug]`, `/es/blog/[slug]`,
  `/es/contacto`. Only Spanish content is listed; there is no English fallback inside `/es/`.
- All interface text (both languages) is in `src/lib/i18n.ts`. hreflang/switch/sitemap pairing is in
  `src/lib/alternates.ts`; Spanish page logic is in `src/lib/es-pages.tsx`.
- As of Dec 13, 2026, both guides are fully translated (8 buyer + 9 seller chapters). Seller ch. 1 is
  `vendedores-empiece-aqui` because the buyer ch. 1 already uses `empiece-aqui` (route slug = file name).
  Every change to an English guide chapter or post needs the same change in its Spanish twin.
- `src/app/` has two root layouts, `(en)` and `(es)`, so `<html lang>` is right per section.
  New English routes go under `src/app/(en)/`. Unmatched URLs use `src/app/global-not-found.tsx`
  (needs `experimental.globalNotFound` in `next.config.ts`).

## Design system

Palette (defined as CSS variables in `src/app/globals.css`, exposed as Tailwind
utilities via `@theme inline`):

| Token | Hex | Usage |
|---|---|---|
| `ink` | `#0a0a0a` | primary text, dark surfaces |
| `paper` | `#fafaf8` | background |
| `paper-dim` | `#f0efea` | section alternation |
| `line` | `#dedcd4` | hairline borders/dividers |
| `muted` | `#6b6b64` | secondary text |
| `kw-red` | `#ce011f` | accent only — links, tags, focus ring, CTAs. Used
sparingly, never as a large fill. |

Typography: **Inter only**, throughout, varying weight (400–800) and tracking for
hierarchy. No second typeface. Uppercase, letter-spaced "eyebrow" labels
(`.label-tag` class) are the recurring signature element — used for categories,
dates, and section labels, echoing an archive/ledger feel that fits the history
content.

Signature layout element: blog post listings use a ledger-style row (date column +
category tag + title + excerpt) rather than image-card grids — see
`src/components/post-entry.tsx`. This was a deliberate choice to fit the
archival/historical-society tone rather than a generic blog template.

Motion: minimal. Hover color transitions only. `prefers-reduced-motion` is
respected globally.

## Navigation

Blog, Buyer's Guide, Neighborhoods, Videos, About in the primary nav; Contact is a
standalone bordered CTA button, not a nav link. Same order on mobile (hamburger
menu). Nav config lives in `src/lib/site-config.ts` — add/remove pages there, the
header and footer both read from it.

## Roadmap (rough, not committed)

- Real MLS/IDX integration on the Listings page, once licensing is sorted.
- Fill in real content for the 3 placeholder history posts, then keep writing —
  target cadence is a couple of posts a month, not a couple a week. Don't let this
  become another unfinished project; realistic pace beats ambitious pace.
- Populate `src/lib/videos-data.ts` as new YouTube videos go up; consider
  auto-pulling from the YouTube Data API instead of manual entries if the channel
  becomes active again.
- More neighborhoods/towns in `src/lib/neighborhoods-data.ts` as posts get written
  to back them.
- Possible future: Supabase-backed CMS with an admin UI, if MDX + git ever becomes
  the bottleneck instead of the content itself. The frontmatter schema was kept
  simple on purpose so it maps cleanly onto a future `posts` table if that happens.
- Logo (see `logo-brief.md` — meant for a separate chat, not this codebase).
- Domain: `siteConfig.url` is `https://www.diazoffice.com` (the bare domain redirects
  to www). Canonicals, sitemap, hreflang and schema all build from it, so it must
  match the domain Vercel serves.

## Seller content build-out (Dec 13, 2026)

Done so the seller side matches the buyer side and can feed a seller roadmap handout:
- Ch. 4 (preparing-your-home): pre-listing inspection section, cost table (labeled estimates), prep
  timeline, task-list checklist (`- [ ]`, renders via remark-gfm). Team covers photos/3D/floor plan/drone.
- Ch. 5 (disclosures-and-local-requirements): city-by-city table, now including Del Rey Oaks and
  Salinas (Residential Building Record Report, required before an agreement of sale, $74.81 for FY 26-27).
- Ch. 6 (what-you-walk-away-with): sample net sheet from a real late-2025 net sheet (~$430K), commission
  shown as "each 1% = $X" rather than a rate; Form 593 in plain terms.
- Ch. 7 (offers-escrow-and-closing): seller escrow timeline table (Day 0 to closing), payoff/demand,
  title issues, HOA documents (Civ. Code 4525/4530), prorations.
- New seller posts (EN + ES): listing-agreement-california, online-home-value-estimates,
  selling-your-home-military-orders, should-you-sell-now-or-wait.
- Real-deal examples come from 914 Acosta Plaza (closed Jan 2026) and are anonymized as "a home I listed
  last year": no address, names or town. Keep it that way.

## Search visibility (audit Dec 10, 2026)

Goal: show up in Google and AI answers (ChatGPT, Claude, Gemini) for local questions,
then funnel readers into the contact and newsletter forms (DashTrackr CRM).

- Full audit and strategy: project doc `claude/search-visibility-audit-2026-12.md`
  (plus the audit Claude Doc it links). Keyword research: `claude/search-research-findings-2026-11.md`
  and `claude/search-research-method.md`. Post rules: `claude/blog-post-requirements.md`.
- Baseline: in no Google top 10 for 16 local searches; ChatGPT never named Anthony as
  an agent; Search Console 89 impressions in the first 10 days; Bing 0.
- Strategy: reviews and the Google Business Profile win "find me an agent" searches
  (slow); content wins question searches (the main fight now). Spanish first, push
  near-page-1 pages up, original MLS data on every town page, fill gaps (Prunedale,
  Soledad, how to choose an agent), earn local links with history content, IndexNow.
- Google Business Profile: "Anthony Diaz Realtor® - KW Coastal Estates" (Maps CID
  7894904780509399078), listed in `siteConfig.sameAs`. Add every agent profile URL
  (Zillow, Realtor.com, KW, LinkedIn, etc.) to `sameAs` as it's created.
- Search Console property: URL-prefix `https://www.diazoffice.com/`. Rerun the audit
  monthly (second Thursday) with the same searches.
- IndexNow (Bing, Yandex, Seznam, Naver; Google doesn't use it): key file
  `public/041155a577f6a435b41e4dd19b880844.txt` must stay deployed. After a deploy is live, run
  `npm run indexnow` from your own machine (pages changed in the last 3 days, by sitemap
  lastmod), `-- --since YYYY-MM-DD`, `-- --all`, or `-- --dry-run`. Expect 200 or 202.
  The Cowork/cloud shells can't reach the live site or api.indexnow.org, so run it locally.
- Town pages (`/neighborhoods/<slug>`, content in `src/content/towns/`, numbers in
  `src/lib/town-market-data.ts`): 13 towns as of Dec 10, 2026. Numbers come from a Matrix
  Residential search of individual sold listings (COE window) plus an Active search, with the
  method written at the top of the data file. Prunedale uses MLS Area 57 minus Moss Landing,
  Carmel-by-the-Sea uses ZIP 93921. Groups under 5 sales are hidden. Refresh quarterly (next:
  early March 2027 with Dec-Feb data), bumping `pulled` and each page's `updated`; consider monthly
  for Salinas, Monterey and Seaside once traffic justifies it.
- Every page sets a www canonical: posts and town pages through their metadata helpers,
  static pages through `alternates.canonical` (checked live Dec 10 against all sitemap URLs).

## Working conventions

- Targeted edits over whole-file rewrites (file corruption risk noted from past
  experience — see `CLAUDE.md`).
- Commit style: `git add . && git commit -m "..." && git push`, conventional
  prefixes (`feat:`, `fix:`, `content:` for new/edited posts).
- Test on live Vercel deploys, not just localhost.
