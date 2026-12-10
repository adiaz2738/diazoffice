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
  detail?: TownMarketDetail; // computed from the sold listings themselves (see below)
};

// Figures computed from the individual sold listings in a Matrix Residential search (Status Sold,
// COE date in the window, same city or ZIP), plus an Active search on `activeDate`.
// - pricePerSqFt: median of Matrix's $/SqFt column
// - medianDom: median days on market (Matrix DOM column)
// - overAskingPct: share of sales that closed above the ORIGINAL list price (Matrix C/OL ratio > 1)
// - byType / byBeds: median sold price and count; the page hides any group with fewer than 5 sales
// - monthsOfInventory: active listings on activeDate / (homes sold in the window / 12)
export type TownMarketDetail = {
  pricePerSqFt: number;
  medianDom: number;
  overAskingPct: number;
  byType: { label: string; count: number; median: number }[];
  byBeds: { label: string; count: number; median: number }[];
  activeListings: number;
  activeDate: string; // ISO
  monthsOfInventory: number;
};

// Moss Landing has no entry on purpose: only 4 resale homes sold in the last 12 months (MLS city
// "Moss Landing", ZIP 95039), too few for a meaningful median.
export const townMarkets: Record<string, TownMarket> = {
  "seaside": {
    mlsCity: "Seaside",
    window: "December 2025 to November 2026",
    windowDates: "12/01/2025-11/30/2026",
    pulled: "2026-12-10",
    medianPrice: 800001,
    homesSold: 142,
    avgDom: 45,
    saleToList: 99.3,
    detail: {
      pricePerSqFt: 689,
      medianDom: 20,
      overAskingPct: 31.0,
      byType: [
        { label: "Single-family", count: 136, median: 806000 },
        { label: "Condo and townhouse", count: 6, median: 614500 },
      ],
      byBeds: [
        { label: "1 bedroom", count: 2, median: 585000 },
        { label: "2 bedrooms", count: 32, median: 718750 },
        { label: "3 bedrooms", count: 75, median: 802000 },
        { label: "4+ bedrooms", count: 33, median: 1010000 },
      ],
      activeListings: 19,
      activeDate: "2026-12-10",
      monthsOfInventory: 1.6,
    },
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
    pulled: "2026-12-10",
    medianPrice: 1130000,
    homesSold: 252,
    avgDom: 49,
    saleToList: 98.1,
    detail: {
      pricePerSqFt: 717,
      medianDom: 25,
      overAskingPct: 18.3,
      byType: [
        { label: "Single-family", count: 179, median: 1250000 },
        { label: "Condo and townhouse", count: 72, median: 592500 },
      ],
      byBeds: [
        { label: "1 bedroom", count: 29, median: 477000 },
        { label: "2 bedrooms", count: 70, median: 790000 },
        { label: "3 bedrooms", count: 93, median: 1200000 },
        { label: "4+ bedrooms", count: 58, median: 1725000 },
      ],
      activeListings: 64,
      activeDate: "2026-12-10",
      monthsOfInventory: 3.0,
    },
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
    pulled: "2026-12-10",
    medianPrice: 1392250,
    homesSold: 142,
    avgDom: 50,
    saleToList: 98.8,
    detail: {
      pricePerSqFt: 1037,
      medianDom: 19,
      overAskingPct: 20.4,
      byType: [
        { label: "Single-family", count: 122, median: 1427500 },
        { label: "Condo and townhouse", count: 18, median: 1177000 },
      ],
      byBeds: [
        { label: "1 bedroom", count: 11, median: 900000 },
        { label: "2 bedrooms", count: 41, median: 1320000 },
        { label: "3 bedrooms", count: 71, median: 1412500 },
        { label: "4+ bedrooms", count: 17, median: 1820000 },
      ],
      activeListings: 32,
      activeDate: "2026-12-10",
      monthsOfInventory: 2.7,
    },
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
    pulled: "2026-12-10",
    medianPrice: 929800,
    homesSold: 167,
    avgDom: 47,
    saleToList: 98.7,
    detail: {
      pricePerSqFt: 513,
      medianDom: 31,
      overAskingPct: 12.0,
      byType: [
        { label: "Single-family", count: 141, median: 1000000 },
        { label: "Condo and townhouse", count: 26, median: 554500 },
      ],
      byBeds: [
        { label: "2 bedrooms", count: 27, median: 530000 },
        { label: "3 bedrooms", count: 88, median: 922500 },
        { label: "4+ bedrooms", count: 52, median: 1159000 },
      ],
      activeListings: 65,
      activeDate: "2026-12-10",
      monthsOfInventory: 4.7,
    },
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
    pulled: "2026-12-10",
    medianPrice: 770000,
    homesSold: 696,
    avgDom: 36,
    saleToList: 99.4,
    detail: {
      pricePerSqFt: 503,
      medianDom: 16,
      overAskingPct: 32.2,
      byType: [
        { label: "Single-family", count: 625, median: 800000 },
        { label: "Condo and townhouse", count: 71, median: 425000 },
      ],
      byBeds: [
        { label: "1 bedroom", count: 16, median: 359000 },
        { label: "2 bedrooms", count: 108, median: 616500 },
        { label: "3 bedrooms", count: 386, median: 767000 },
        { label: "4+ bedrooms", count: 186, median: 900000 },
      ],
      activeListings: 116,
      activeDate: "2026-12-10",
      monthsOfInventory: 2.0,
    },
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
    pulled: "2026-12-10",
    medianPrice: 3495000,
    homesSold: 63,
    avgDom: 46,
    saleToList: 96.5,
    detail: {
      pricePerSqFt: 2057,
      medianDom: 29,
      overAskingPct: 9.5,
      byType: [
        { label: "Single-family", count: 59, median: 3500000 },
        { label: "Condo and townhouse", count: 4, median: 2075000 },
      ],
      byBeds: [
        { label: "1 bedroom", count: 2, median: 1117500 },
        { label: "2 bedrooms", count: 15, median: 2650000 },
        { label: "3 bedrooms", count: 35, median: 3500000 },
        { label: "4+ bedrooms", count: 11, median: 5300000 },
      ],
      activeListings: 17,
      activeDate: "2026-12-10",
      monthsOfInventory: 3.2,
    },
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
  `Source: MLSListings Matrix. Residential homes sold ${m.windowDates}, ${m.mlsCity}${m.detail ? `; active listings as of ${m.detail.activeDate}` : ""}. Pulled ${m.pulled}. Data deemed reliable but not guaranteed.`;
