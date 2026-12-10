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
  "soledad": {
    mlsCity: "Soledad",
    window: "December 2025 to November 2026",
    windowDates: "12/01/2025-11/30/2026",
    pulled: "2026-12-10",
    medianPrice: 688000,
    homesSold: 56,
    avgDom: 31,
    saleToList: 99.4,
    detail: {
      pricePerSqFt: 414,
      medianDom: 15,
      overAskingPct: 26.8,
      byType: [
        { label: "Single-family", count: 46, median: 702500 },
        { label: "Condo and townhouse", count: 10, median: 386900 },
      ],
      byBeds: [
        { label: "2 bedrooms", count: 8, median: 392500 },
        { label: "3 bedrooms", count: 18, median: 627500 },
        { label: "4+ bedrooms", count: 27, median: 730000 },
      ],
      activeListings: 11,
      activeDate: "2026-12-10",
      monthsOfInventory: 2.4,
    },
    medianByYear: [
      { year: "2021", median: 555000 },
      { year: "2022", median: 599500 },
      { year: "2023", median: 577000 },
      { year: "2024", median: 618000 },
      { year: "2025", median: 640000 },
      { year: "2026 (Jan to Nov)", median: 695500 },
    ],
  },
  "king-city": {
    mlsCity: "King City",
    window: "December 2025 to November 2026",
    windowDates: "12/01/2025-11/30/2026",
    pulled: "2026-12-10",
    medianPrice: 552953,
    homesSold: 79,
    avgDom: 45,
    saleToList: 99.3,
    detail: {
      pricePerSqFt: 369,
      medianDom: 22,
      overAskingPct: 30.4,
      byType: [
        { label: "Single-family", count: 77, median: 557500 },
      ],
      byBeds: [
        { label: "2 bedrooms", count: 7, median: 400000 },
        { label: "3 bedrooms", count: 39, median: 539000 },
        { label: "4+ bedrooms", count: 32, median: 620000 },
      ],
      activeListings: 14,
      activeDate: "2026-12-10",
      monthsOfInventory: 2.1,
    },
    medianByYear: [
      { year: "2021", median: 455000 },
      { year: "2022", median: 480000 },
      { year: "2023", median: 502500 },
      { year: "2024", median: 505000 },
      { year: "2025", median: 550000 },
      { year: "2026 (Jan to Nov)", median: 552953 },
    ],
  },
  "carmel-valley": {
    mlsCity: "Carmel Valley",
    window: "December 2025 to November 2026",
    windowDates: "12/01/2025-11/30/2026",
    pulled: "2026-12-10",
    medianPrice: 1542500,
    homesSold: 74,
    avgDom: 98,
    saleToList: 95.7,
    detail: {
      pricePerSqFt: 704,
      medianDom: 48,
      overAskingPct: 6.8,
      byType: [
        { label: "Single-family", count: 74, median: 1542500 },
      ],
      byBeds: [
        { label: "2 bedrooms", count: 16, median: 942000 },
        { label: "3 bedrooms", count: 29, median: 1550000 },
        { label: "4+ bedrooms", count: 28, median: 1960000 },
      ],
      activeListings: 43,
      activeDate: "2026-12-10",
      monthsOfInventory: 7.0,
    },
    medianByYear: [
      { year: "2021", median: 1502500 },
      { year: "2022", median: 1450000 },
      { year: "2023", median: 1650000 },
      { year: "2024", median: 1485000 },
      { year: "2025", median: 1585000 },
      { year: "2026 (Jan to Nov)", median: 1542500 },
    ],
  },
  "pebble-beach": {
    mlsCity: "Pebble Beach",
    window: "December 2025 to November 2026",
    windowDates: "12/01/2025-11/30/2026",
    pulled: "2026-12-10",
    medianPrice: 2985000,
    homesSold: 99,
    avgDom: 66,
    saleToList: 96.1,
    detail: {
      pricePerSqFt: 1168,
      medianDom: 46,
      overAskingPct: 12.1,
      byType: [
        { label: "Single-family", count: 89, median: 3051000 },
        { label: "Condo and townhouse", count: 10, median: 1105000 },
      ],
      byBeds: [
        { label: "2 bedrooms", count: 5, median: 887500 },
        { label: "3 bedrooms", count: 48, median: 2462500 },
        { label: "4+ bedrooms", count: 46, median: 4757500 },
      ],
      activeListings: 39,
      activeDate: "2026-12-10",
      monthsOfInventory: 4.7,
    },
    medianByYear: [
      { year: "2021", median: 2800000 },
      { year: "2022", median: 3150000 },
      { year: "2023", median: 2667000 },
      { year: "2024", median: 2612500 },
      { year: "2025", median: 2625000 },
      { year: "2026 (Jan to Nov)", median: 3025000 },
    ],
  },
  "del-rey-oaks": {
    mlsCity: "Del Rey Oaks",
    window: "December 2025 to November 2026",
    windowDates: "12/01/2025-11/30/2026",
    pulled: "2026-12-10",
    medianPrice: 900000,
    homesSold: 15,
    avgDom: 54,
    saleToList: 98.3,
    smallSample: true,
    detail: {
      pricePerSqFt: 643,
      medianDom: 30,
      overAskingPct: 6.7,
      byType: [
        { label: "Single-family", count: 12, median: 970500 },
      ],
      byBeds: [
        { label: "2 bedrooms", count: 5, median: 749000 },
        { label: "3 bedrooms", count: 5, median: 900000 },
      ],
      activeListings: 3,
      activeDate: "2026-12-10",
      monthsOfInventory: 2.4,
    },
    medianByYear: [
      { year: "2021", median: 788500 },
      { year: "2022", median: 875000 },
      { year: "2023", median: 775000 },
      { year: "2024", median: 842500 },
      { year: "2025", median: 1002500 },
      { year: "2026 (Jan to Nov)", median: 877500 },
    ],
  },
  "prunedale": {
    mlsCity: "MLS Area 57 (Prunedale and Elkhorn), not counting Moss Landing addresses; yearly medians are for all of Area 57",
    window: "December 2025 to November 2026",
    windowDates: "12/01/2025-11/30/2026",
    pulled: "2026-12-10",
    medianPrice: 919000,
    homesSold: 67,
    avgDom: 37,
    detail: {
      pricePerSqFt: 515,
      medianDom: 19,
      overAskingPct: 28.4,
      byType: [
        { label: "Single-family", count: 65, median: 892000 },
      ],
      byBeds: [
        { label: "3 bedrooms", count: 51, median: 880000 },
        { label: "4+ bedrooms", count: 10, median: 1070000 },
      ],
      activeListings: 13,
      activeDate: "2026-12-10",
      monthsOfInventory: 2.3,
    },
    medianByYear: [
      { year: "2021", median: 800000 },
      { year: "2022", median: 885000 },
      { year: "2023", median: 900000 },
      { year: "2024", median: 898900 },
      { year: "2025", median: 899995 },
      { year: "2026 (Jan to Nov)", median: 917000 },
    ],
  },
  "greenfield": {
    mlsCity: "Greenfield",
    window: "December 2025 to November 2026",
    windowDates: "12/01/2025-11/30/2026",
    pulled: "2026-12-10",
    medianPrice: 600000,
    homesSold: 44,
    avgDom: 39,
    saleToList: 98.5,
    detail: {
      pricePerSqFt: 378,
      medianDom: 15.5,
      overAskingPct: 25,
      byType: [
        { label: "Single-family", count: 44, median: 600000 },
      ],
      byBeds: [
        { label: "2 bedrooms", count: 6, median: 410000 },
        { label: "3 bedrooms", count: 15, median: 585000 },
        { label: "4+ bedrooms", count: 21, median: 628000 },
      ],
      activeListings: 16,
      activeDate: "2026-12-10",
      monthsOfInventory: 4.4,
    },
    medianByYear: [
      { year: "2021", median: 500000 },
      { year: "2022", median: 508500 },
      { year: "2023", median: 496450 },
      { year: "2024", median: 525000 },
      { year: "2025", median: 560000 },
      { year: "2026 (Jan to Nov)", median: 600000 },
    ],
  },
  // Gonzales and Castroville: under 10 sales a year under their own city names, and their MLS
  // areas (94, 137) are smaller still, so no detail block; the page flags the small sample.
  "gonzales": {
    mlsCity: "Gonzales",
    window: "December 2025 to November 2026",
    windowDates: "12/01/2025-11/30/2026",
    pulled: "2026-12-10",
    medianPrice: 782500,
    homesSold: 8,
    avgDom: 27,
    saleToList: 99.4,
    smallSample: true,
    medianByYear: [
      { year: "2021", median: 550000 },
      { year: "2022", median: 565000 },
      { year: "2023", median: 593500 },
      { year: "2024", median: 618000 },
      { year: "2025", median: 677500 },
      { year: "2026 (Jan to Nov)", median: 745000 },
    ],
  },
  "castroville": {
    mlsCity: "Castroville",
    window: "December 2025 to November 2026",
    windowDates: "12/01/2025-11/30/2026",
    pulled: "2026-12-10",
    medianPrice: 670000,
    homesSold: 9,
    avgDom: 34,
    saleToList: 100.6,
    smallSample: true,
    medianByYear: [
      { year: "2021", median: 780000 },
      { year: "2022", median: 632500 },
      { year: "2023", median: 655000 },
      { year: "2024", median: 700000 },
      { year: "2025", median: 833000 },
      { year: "2026 (Jan to Nov)", median: 736500 },
    ],
  },
};

export const marketSourceLine = (m: TownMarket) =>
  `Source: MLSListings Matrix. Residential homes sold ${m.windowDates}, ${m.mlsCity}${m.detail ? `; active listings as of ${m.detail.activeDate}` : ""}. Pulled ${m.pulled}. Data deemed reliable but not guaranteed.`;
