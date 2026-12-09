// Market snapshots for the town pages (/neighborhoods/<slug>). Every number here comes from an
// MLSListings Matrix pull, following MLS-Market-Data-Pull-Instructions.md in the project docs:
// Residential, solds by close date, median as the headline price. Pulled with the Stats module
// (Customize), filtered by ZIP and grouped by City, so each figure is the MLS city inside its ZIP(s).
// Carmel-by-the-Sea is grouped by ZIP 93921 instead, because MLS "Carmel" also covers county areas.
// Refresh quarterly. Update `pulled` and the town page's `updated` frontmatter when you do.

export type TownMarket = {
  mlsCity: string; // the exact Matrix city used
  window: string; // display label for the sold window, e.g. "Dec 2025 to Nov 2026"
  windowDates: string; // the exact COE range searched, e.g. "12/01/2025-11/30/2026"
  pulled: string; // ISO date the numbers were pulled
  medianPrice: number;
  homesSold: number;
  avgDom: number; // Matrix Stats "Days to Sell, Average" for the sold homes
  saleToList?: number; // Matrix Stats "Sale Price to List Price Ratio", as a percent (99.3 = 99.3%)
  monthsInventory?: number; // latest full month, from the Months of Inventory stat
  monthsInventoryMonth?: string; // e.g. "Nov 2026"
  medianByYear?: { year: string; median: number }[]; // full years, plus the current year labeled as partial
  smallSample?: boolean; // true when the window has under about 20 sales
};

// Moss Landing has no entry on purpose: only 4 resale homes sold in the last 12 months (MLS city
// "Moss Landing", ZIP 95039), too few for a meaningful median.
export const townMarkets: Record<string, TownMarket> = {
  "seaside": {
    mlsCity: "Seaside (ZIP 93955)",
    window: "December 2025 to November 2026",
    windowDates: "12/01/2025-11/30/2026",
    pulled: "2026-12-09",
    medianPrice: 800001,
    homesSold: 141,
    avgDom: 45,
    saleToList: 99.3,
    medianByYear: [
      { year: "2021", median: 700000 },
      { year: "2022", median: 755000 },
      { year: "2023", median: 732500 },
      { year: "2024", median: 810000 },
      { year: "2025", median: 787000 },
      { year: "2026 (Jan to Nov)", median: 800001 },
    ],
  },
  "monterey": {
    mlsCity: "Monterey (ZIP 93940)",
    window: "December 2025 to November 2026",
    windowDates: "12/01/2025-11/30/2026",
    pulled: "2026-12-09",
    medianPrice: 1130000,
    homesSold: 252,
    avgDom: 49,
    saleToList: 98.1,
    medianByYear: [
      { year: "2021", median: 950308 },
      { year: "2022", median: 1100000 },
      { year: "2023", median: 1200000 },
      { year: "2024", median: 1100000 },
      { year: "2025", median: 1150000 },
      { year: "2026 (Jan to Nov)", median: 1137500 },
    ],
  },
  "pacific-grove": {
    mlsCity: "Pacific Grove (ZIP 93950)",
    window: "December 2025 to November 2026",
    windowDates: "12/01/2025-11/30/2026",
    pulled: "2026-12-09",
    medianPrice: 1392250,
    homesSold: 142,
    avgDom: 50,
    saleToList: 98.8,
    medianByYear: [
      { year: "2021", median: 1300000 },
      { year: "2022", median: 1390000 },
      { year: "2023", median: 1497500 },
      { year: "2024", median: 1490000 },
      { year: "2025", median: 1338500 },
      { year: "2026 (Jan to Nov)", median: 1417750 },
    ],
  },
  "marina": {
    mlsCity: "Marina (ZIP 93933)",
    window: "December 2025 to November 2026",
    windowDates: "12/01/2025-11/30/2026",
    pulled: "2026-12-09",
    medianPrice: 929800,
    homesSold: 167,
    avgDom: 47,
    saleToList: 98.7,
    medianByYear: [
      { year: "2021", median: 769000 },
      { year: "2022", median: 829000 },
      { year: "2023", median: 864000 },
      { year: "2024", median: 924500 },
      { year: "2025", median: 890000 },
      { year: "2026 (Jan to Nov)", median: 929800 },
    ],
  },
  "salinas": {
    mlsCity: "Salinas (ZIPs 93901, 93905, 93906, 93907, 93908)",
    window: "December 2025 to November 2026",
    windowDates: "12/01/2025-11/30/2026",
    pulled: "2026-12-09",
    medianPrice: 770000,
    homesSold: 696,
    avgDom: 36,
    saleToList: 99.4,
    medianByYear: [
      { year: "2021", median: 669125 },
      { year: "2022", median: 700000 },
      { year: "2023", median: 725000 },
      { year: "2024", median: 740000 },
      { year: "2025", median: 765000 },
      { year: "2026 (Jan to Nov)", median: 780000 },
    ],
  },
  "carmel-by-the-sea": {
    mlsCity: "ZIP 93921, Carmel-by-the-Sea",
    window: "December 2025 to November 2026",
    windowDates: "12/01/2025-11/30/2026",
    pulled: "2026-12-09",
    medianPrice: 3495000,
    homesSold: 63,
    avgDom: 46,
    saleToList: 96.5,
    medianByYear: [
      { year: "2021", median: 2600000 },
      { year: "2022", median: 3025000 },
      { year: "2023", median: 3000000 },
      { year: "2024", median: 3200000 },
      { year: "2025", median: 3200000 },
      { year: "2026 (Jan to Nov)", median: 3500000 },
    ],
  },
};

export const marketSourceLine = (m: TownMarket) =>
  `Source: MLSListings, Inc., ${m.windowDates}. Residential, ${m.mlsCity}. Pulled ${m.pulled}. Data deemed reliable but not guaranteed.`;
