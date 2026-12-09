// Town history timelines (the "master timeline" on a town's overview post).
// Events live in one data file per town under src/lib/timelines/, and <HistoryTimeline town="..." />
// renders them. Adding an event means adding one entry to that town's file.

export const timelineTags = [
  "name",
  "mission",
  "founding",
  "real-estate",
  "arts",
  "architecture",
  "civic",
  "people",
] as const;

export type TimelineTag = (typeof timelineTags)[number];

export const timelineTagLabels: Record<TimelineTag, string> = {
  name: "The name",
  mission: "Mission",
  founding: "Founding",
  "real-estate": "Real estate",
  arts: "Arts",
  architecture: "Architecture",
  civic: "City life",
  people: "People",
};

export type TimelineEra = {
  id: string;
  title: string;
  range: string; // display text, e.g. "1888–1901"
};

export type TimelineSource = {
  /** Book or publication, e.g. "Kent Seavey, Carmel: A History in Architecture (Arcadia, 2007)". */
  label: string;
  /** Part of the label to set in italics (a book or publication title). */
  italic?: string;
  /** Page or pages, e.g. "37" or "28-29". */
  page?: string;
  /** True when the page number was read off the facing page. Inferred pages aren't shown until checked. */
  pageInferred?: boolean;
  url?: string;
};

export type HistoryTimelineEvent = {
  /** Anchor id, e.g. "1902-carmel-development-company". Must be unique within the town. */
  id: string;
  /** Display date: "1902", "1856–1859", "1830s", "Mid-1930s", "September 2026". */
  date: string;
  /** Machine-readable year for <time dateTime> and sorting. */
  year: number;
  era: string; // TimelineEra["id"]
  headline: string;
  summary: string;
  tags: TimelineTag[];
  sources: TimelineSource[];
  /**
   * Editing only, never rendered.
   * book = from Seavey; web = from a cited online source; conflict = sources disagree (word it so it
   * doesn't pick a side); to-source = needs a second source and stays off the page.
   */
  status: "book" | "web" | "conflict" | "to-source";
  /** Optional slug of a post on the site. Only linked when that post is visible (drafts hide it in production). */
  link?: string;
  linkLabel?: string;
  /** Editing notes, never rendered. */
  notes?: string;
};

export type HistoryTimelineData = {
  town: string; // neighborhood slug
  townName: string;
  eras: TimelineEra[];
  events: HistoryTimelineEvent[];
};
