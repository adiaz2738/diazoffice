export type TownFrontmatter = {
  name: string; // display name, e.g. "Seaside"
  title: string; // page H1 and <title>, e.g. "Living in Seaside, CA: Homes, Prices and History"
  seoDescription: string;
  shortAnswer: string; // 2-3 sentence direct answer under the title
  status: "draft" | "published";
  translationOf?: string; // Spanish files only: the English town slug (same as the file's slug)
  date: string; // ISO, first published
  updated?: string; // ISO, set when facts or stats are refreshed
  keyFacts?: { label: string; value: string }[]; // practical facts grid (city/county, water, schools by name, commute)
  guideLinks?: string[]; // guide chapter or post slugs to feature under "Buying or selling here"
  faq?: { q: string; a: string }[];
  sources?: string[];
};

export type Town = TownFrontmatter & {
  slug: string; // matches a Neighborhood["slug"] in src/lib/neighborhoods-data.ts
  content: string;
};
