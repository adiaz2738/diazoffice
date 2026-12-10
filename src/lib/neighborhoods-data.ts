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
  {
    slug: "prunedale",
    name: "Prunedale",
    lat: 36.7758,
    lng: -121.6697,
    blurb:
      "Rolling North County hills between Salinas and Watsonville, with homes on bigger lots and plenty of oak trees.",
  },
  {
    slug: "del-rey-oaks",
    name: "Del Rey Oaks",
    lat: 36.5933,
    lng: -121.835,
    blurb:
      "A small, mostly residential city tucked between Monterey and Seaside.",
  },
  {
    slug: "carmel-valley",
    name: "Carmel Valley",
    lat: 36.4797,
    lng: -121.7322,
    blurb:
      "Sunnier and warmer than the coast, from neighborhoods near the mouth of the valley to ranches past the Village.",
  },
  {
    slug: "pebble-beach",
    name: "Pebble Beach",
    lat: 36.5689,
    lng: -121.9466,
    blurb:
      "The Del Monte Forest: 17-Mile Drive, the golf courses, and mostly larger homes on bigger lots.",
  },
  {
    slug: "soledad",
    name: "Soledad",
    lat: 36.4247,
    lng: -121.3263,
    blurb:
      "A Salinas Valley town named for the 1791 mission, and the gateway to the west side of Pinnacles National Park.",
  },
  {
    slug: "king-city",
    name: "King City",
    lat: 36.2128,
    lng: -121.1261,
    blurb:
      "The South County hub on Highway 101, surrounded by farmland, vineyards and ranches.",
  },
  {
    slug: "greenfield",
    name: "Greenfield",
    lat: 36.3208,
    lng: -121.2439,
    blurb:
      "A Salinas Valley city between Soledad and King City, surrounded by farmland and vineyards.",
  },
  {
    slug: "gonzales",
    name: "Gonzales",
    lat: 36.5066,
    lng: -121.4444,
    blurb:
      "A small Salinas Valley city on Highway 101, about 15 miles south of Salinas.",
  },
  {
    slug: "castroville",
    name: "Castroville",
    lat: 36.7658,
    lng: -121.758,
    blurb:
      "The Artichoke Center of the World, a small unincorporated town near the mouth of the Salinas River.",
  },
];
