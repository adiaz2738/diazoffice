export type Neighborhood = {
  slug: string;
  name: string;
  lat: number;
  lng: number;
  blurb: string;
  blurbEs: string; // Spanish blurb for /es/vecindarios
};

// Neighborhood plus the slug of its matching history post (if any), resolved
// server-side with getPostByNeighborhood so client map components don't need
// filesystem access.
export type NeighborhoodWithHistory = Neighborhood & {
  historySlug?: string;
  hasTownPage?: boolean;
  townHref?: string; // overrides the default /neighborhoods/<slug> link (used by the Spanish map)
  historyHref?: string; // overrides the default /blog/<historySlug> link
};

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
    blurbEs:
      "Cabañas de cuento, casas sin número de calle hasta hace poco y una colonia de artistas que dio forma a las reglas de construcción del pueblo.",
  },
  {
    slug: "monterey",
    name: "Monterey",
    lat: 36.6002,
    lng: -121.8947,
    blurb:
      "Once the sardine capital of the world. Cannery Row is named literally, not romantically.",
    blurbEs:
      "Fue la capital mundial de la sardina. Cannery Row se llama así porque de verdad era la calle de las enlatadoras.",
  },
  {
    slug: "pacific-grove",
    name: "Pacific Grove",
    lat: 36.6177,
    lng: -121.9166,
    blurb: "Butterfly Town USA, and the Methodist retreat that built it on a grid.",
    blurbEs:
      "\"Butterfly Town USA\", el pueblo de las mariposas, y el retiro metodista que lo trazó en cuadrícula.",
  },
  {
    slug: "seaside",
    name: "Seaside",
    lat: 36.6111,
    lng: -121.85,
    blurb:
      "A doctor's 1880s town plan, an Army base next door, and a city still growing on former Fort Ord land.",
    blurbEs:
      "El plan de pueblo de un doctor en la década de 1880, una base del Ejército al lado y una ciudad que sigue creciendo en el antiguo Fort Ord.",
  },
  {
    slug: "marina",
    name: "Marina",
    lat: 36.6844,
    lng: -121.8025,
    blurb:
      "A small town at the north end of the bay that grew up beside Fort Ord, and kept growing after it closed.",
    blurbEs:
      "Un pueblo pequeño en el extremo norte de la bahía que creció junto a Fort Ord, y siguió creciendo después de que cerró.",
  },
  {
    slug: "moss-landing",
    name: "Moss Landing",
    lat: 36.8038,
    lng: -121.7885,
    blurb:
      "A working harbor town with a power plant skyline, and a quieter story about why parts of it sit empty.",
    blurbEs:
      "Un puerto de trabajo con una planta eléctrica en el horizonte, y una historia más tranquila sobre por qué partes del pueblo están vacías.",
  },
  {
    slug: "salinas",
    name: "Salinas",
    lat: 36.6777,
    lng: -121.6555,
    blurb:
      "Salad Bowl of the World, and Ohlone land long before that. The valley's agricultural story starts here.",
    blurbEs:
      "La \"ensaladera del mundo\", y tierra ohlone mucho antes. La historia agrícola del valle empieza aquí.",
  },
  {
    slug: "prunedale",
    name: "Prunedale",
    lat: 36.7758,
    lng: -121.6697,
    blurb:
      "Rolling North County hills between Salinas and Watsonville, with homes on bigger lots and plenty of oak trees.",
    blurbEs:
      "Lomas del norte del condado entre Salinas y Watsonville, con casas en terrenos más grandes y muchos robles.",
  },
  {
    slug: "del-rey-oaks",
    name: "Del Rey Oaks",
    lat: 36.5933,
    lng: -121.835,
    blurb:
      "A small, mostly residential city tucked between Monterey and Seaside.",
    blurbEs:
      "Una ciudad pequeña, casi toda residencial, entre Monterey y Seaside.",
  },
  {
    slug: "carmel-valley",
    name: "Carmel Valley",
    lat: 36.4797,
    lng: -121.7322,
    blurb:
      "Sunnier and warmer than the coast, from neighborhoods near the mouth of the valley to ranches past the Village.",
    blurbEs:
      "Más soleado y cálido que la costa, desde vecindarios cerca de la entrada del valle hasta ranchos más allá del Village.",
  },
  {
    slug: "pebble-beach",
    name: "Pebble Beach",
    lat: 36.5689,
    lng: -121.9466,
    blurb:
      "The Del Monte Forest: 17-Mile Drive, the golf courses, and mostly larger homes on bigger lots.",
    blurbEs:
      "El bosque Del Monte: 17-Mile Drive, los campos de golf y, en su mayoría, casas grandes en terrenos amplios.",
  },
  {
    slug: "soledad",
    name: "Soledad",
    lat: 36.4247,
    lng: -121.3263,
    blurb:
      "A Salinas Valley town named for the 1791 mission, and the gateway to the west side of Pinnacles National Park.",
    blurbEs:
      "Un pueblo del valle de Salinas que lleva el nombre de la misión de 1791, y la entrada al lado oeste del Parque Nacional Pinnacles.",
  },
  {
    slug: "king-city",
    name: "King City",
    lat: 36.2128,
    lng: -121.1261,
    blurb:
      "The South County hub on Highway 101, surrounded by farmland, vineyards and ranches.",
    blurbEs:
      "El centro del sur del condado sobre la Highway 101, rodeado de campos de cultivo, viñedos y ranchos.",
  },
  {
    slug: "greenfield",
    name: "Greenfield",
    lat: 36.3208,
    lng: -121.2439,
    blurb:
      "A Salinas Valley city between Soledad and King City, surrounded by farmland and vineyards.",
    blurbEs:
      "Una ciudad del valle de Salinas entre Soledad y King City, rodeada de campos de cultivo y viñedos.",
  },
  {
    slug: "gonzales",
    name: "Gonzales",
    lat: 36.5066,
    lng: -121.4444,
    blurb:
      "A small Salinas Valley city on Highway 101, about 15 miles south of Salinas.",
    blurbEs:
      "Una ciudad pequeña del valle de Salinas sobre la Highway 101, a unas 15 millas al sur de Salinas.",
  },
  {
    slug: "castroville",
    name: "Castroville",
    lat: 36.7658,
    lng: -121.758,
    blurb:
      "The Artichoke Center of the World, a small unincorporated town near the mouth of the Salinas River.",
    blurbEs:
      "La \"capital mundial de la alcachofa\", un pueblo pequeño no incorporado cerca de la desembocadura del río Salinas.",
  },
];
