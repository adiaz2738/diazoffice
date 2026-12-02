import type { BlogCategorySlug, PostTopic } from "@/lib/site-config";

export type TimelineEntry = {
  date: string; // display string, e.g. "1925" or "July 2026" — not necessarily ISO, often approximate
  label: string; // short title for the collapsed view
  description: string; // shown when expanded
  confirmed: boolean; // false = show "unconfirmed" note instead of treating it as settled fact
  sourceLabel?: string; // e.g. "Carmel Pine Cone" — only if confirmed and a specific source backs this exact entry
  sourceUrl?: string;
};

export type PostFrontmatter = {
  title: string;
  excerpt: string;
  date: string; // ISO format: 2026-03-14
  updated?: string; // ISO; set when the content is meaningfully revised (new stats, rule changes). Shown on the page and in schema.
  category: BlogCategorySlug;
  topic?: PostTopic; // "buying" | "selling", replaces the category label on cards and the post page
  coverImage?: string;
  seoDescription?: string;
  status: "draft" | "published";
  sources?: string[]; // book/citation names — keeps you honest at a glance
  timeline?: TimelineEntry[];
  timelinePlacement?: "top" | "bottom"; // defaults to "bottom" when timeline exists
  timelineStyle?: "simple" | "horizontal"; // defaults to "simple" when unset
  chapter?: number; // position within a guide (see src/lib/guides.ts), unset for non-guide posts
  neighborhood?: string; // matches a Neighborhood["slug"] in src/lib/neighborhoods-data.ts, for the /neighborhoods cards
  related?: string[]; // slugs to show first under "Related reading" (same language); the rest are picked automatically
  shortAnswer?: string; // 2-3 sentence direct answer shown under the title (the passage search engines and AI tools quote)
  keyTakeaways?: string[]; // 3-7 one-line bullets under the short answer; "Label: text" bolds the label
  faq?: { q: string; a: string }[]; // optional Q&A shown near the end of the post and marked up as FAQPage schema
  video?: { youtubeId: string; title: string; description: string; uploadDate: string }; // YouTube video embedded in the post with <PostVideo />; adds VideoObject schema
  translationOf?: string; // Spanish posts only (src/content/es/posts): slug of the English post this translates
};

export type Post = PostFrontmatter & {
  slug: string;
  content: string;
  readingTime: string;
};
