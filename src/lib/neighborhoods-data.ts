export type Neighborhood = {
  slug: string;
  name: string;
  lat: number;
  lng: number;
  blurb: string;
};

// Neighborhood plus the slug of its matching history post (if any), resolved
// server-side with getPostByNeighborhood so client map components don't need
// filesystem access.
export type NeighborhoodWithHistory = Neighborhood & { historySlug?: string; hasTownPage?: boolean };

// Starter set covering Monterey County. Add more as you write the history posts
// that back them — keep blurb short, the depth lives in the linked post.
// Each card's "Read the history" link is resolved automatically by matching
// this slug against a post's frontmatter `neighborhood` field.
export const neighborhoods: Neighborhood[] = [
  {
    slug: "carmel-by-the-sea",
    name: "Carmel-by-the-Sea",
    lat: 36.5552,
    lng: -121.9233,
    blurb:
      "Fairy-tale cottages, no street addresses, and an arts colony origin story that shaped the town's building code.",
  },
  {
    slug: "monterey",
    name: "Monterey",
    lat: 36.6002,
    lng: -121.8947,
    blurb:
      "Once the sardine capital of the world. Cannery Row is named literally, not romantically.",
  },
  {
    slug: "pacific-grove",
    name: "Pacific Grove",
    lat: 36.6177,
    lng: -121.9166,
    blurb: "Butterfly Town USA, and the Methodist retreat that built it on a grid.",
  },
  {
    slug: "seaside",
    name: "Seaside",
    lat: 36.6111,
    lng: -121.85,
    blurb:
      "A doctor's 1880s town plan, an Army base next door, and a city still growing on former Fort Ord land.",
  },
  {
    slug: "marina",
    name: "Marina",
    lat: 36.6844,
    lng: -121.8025,
    blurb:
      "A small town at the north end of the bay that grew up beside Fort Ord, and kept growing after it closed.",
  },
  {
    slug: "moss-landing",
    name: "Moss Landing",
    lat: 36.8038,
    lng: -121.7885,
    blurb:
      "A working harbor town with a power plant skyline, and a quieter story about why parts of it sit empty.",
  },
  {
    slug: "salinas",
    name: "Salinas",
    lat: 36.6777,
    lng: -121.6555,
    blurb:
      "Salad Bowl of the World, and Ohlone land long before that. The valley's agricultural story starts here.",
  },
];
