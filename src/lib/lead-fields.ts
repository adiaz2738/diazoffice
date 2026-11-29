// Allowed values for the optional lead fields sent to DashTrackr.
// Shared by the forms (to render choices) and the API routes (to validate).
// Anything not in these lists is dropped on the server, never forwarded.
// Payload contract: docs/lead-forms.md.

export const INTERESTS = ["buying", "selling", "relocating", "investing", "exploring"] as const;
export const TIMEFRAMES = ["0-3", "3-6", "6-12", "exploring"] as const;
export const NEWSLETTER_TOPICS = ["market_updates", "blog", "listings"] as const;

export type Interest = (typeof INTERESTS)[number];
export type Timeframe = (typeof TIMEFRAMES)[number];
export type NewsletterTopic = (typeof NEWSLETTER_TOPICS)[number];

/** Allowed `source` values. Add a new one here when a new form goes on the site (60 chars max). */
export const CONTACT_SOURCES = ["contact-form"] as const;
export const NEWSLETTER_SOURCES = ["newsletter-footer", "newsletter-contact", "newsletter-post"] as const;

export type NewsletterSource = (typeof NEWSLETTER_SOURCES)[number];

/** Submissions faster than this (ms from first render) are treated like the honeypot. */
export const MIN_FILL_MS = 2000;

const PAGE_MAX = 200;
const CAMPAIGN_RE = /^[a-z0-9_-]{1,60}$/;

export type LeadExtras = {
  interests?: Interest[];
  timeframe?: Timeframe;
  newsletterTopics?: NewsletterTopic[];
  newsletterOptIn?: boolean;
  lang?: "en" | "es";
  page?: string;
  campaign?: string;
};

function pickList<T extends string>(value: unknown, allowed: readonly T[]): T[] | undefined {
  if (!Array.isArray(value)) return undefined;
  const kept = [...new Set(value.filter((v): v is T => typeof v === "string" && allowed.includes(v as T)))];
  return kept.length > 0 ? kept : undefined;
}

function pickOne<T extends string>(value: unknown, allowed: readonly T[]): T | undefined {
  return typeof value === "string" && allowed.includes(value as T) ? (value as T) : undefined;
}

/** A site path like "/es/contacto": no domain, no query string or hash, 200 chars max. */
export function cleanPage(value: unknown): string | undefined {
  if (typeof value !== "string") return undefined;
  const page = value.trim();
  if (!page.startsWith("/") || page.startsWith("//")) return undefined;
  if (page.length > PAGE_MAX || /[?#\s]/.test(page)) return undefined;
  return page;
}

/** A campaign code like "qr-oh-1205": letters, digits, - and _ only, 60 chars max. Stored lowercase. */
export function cleanCampaign(value: unknown): string | undefined {
  if (typeof value !== "string") return undefined;
  const code = value.trim().toLowerCase();
  return CAMPAIGN_RE.test(code) ? code : undefined;
}

/**
 * True when the submission looks like a bot: the hidden honeypot is filled in,
 * or the form was sent less than MIN_FILL_MS after it first rendered.
 * A missing fill time (e.g. a curl test) is not treated as a bot.
 */
export function looksLikeBot(body: Record<string, unknown>): boolean {
  if (typeof body.website === "string" && body.website.trim() !== "") return true;
  if (typeof body.fillMs === "number" && body.fillMs >= 0 && body.fillMs < MIN_FILL_MS) return true;
  return false;
}

/** Validates the optional fields for a lead. Unknown or bad values are dropped. */
export function cleanExtras(body: Record<string, unknown>, type: "contact" | "newsletter"): LeadExtras {
  const extras: LeadExtras = {
    lang: pickOne(body.lang, ["en", "es"] as const),
    page: cleanPage(body.page),
    campaign: cleanCampaign(body.campaign),
  };

  if (type === "contact") {
    extras.interests = pickList(body.interests, INTERESTS);
    extras.timeframe = pickOne(body.timeframe, TIMEFRAMES);
    if (body.newsletterOptIn === true) extras.newsletterOptIn = true;
  } else {
    extras.newsletterTopics = pickList(body.newsletterTopics, NEWSLETTER_TOPICS);
  }

  // Leave out anything without a value, never send null or empty.
  return Object.fromEntries(Object.entries(extras).filter(([, v]) => v !== undefined)) as LeadExtras;
}
