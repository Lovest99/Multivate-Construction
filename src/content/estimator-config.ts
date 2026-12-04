import type { EstimatorConfig } from "../types/estimator";

/**
 * MULTIVATE CONSTRUCTION — ESTIMATOR RATE BANDS (USD)
 * ============================================================================
 * CLIENT EDITABLE FILE — No developer required to update pricing bands.
 *
 * HOW TO UPDATE RATES:
 * 1. Find the project type under `bands` (residential, commercial, renovations, civil-works).
 * 2. Update `min` and `max` (in USD) or `weeksMin` / `weeksMax` for `basic`, `standard`, or `premium`.
 * 3. Update `lastReviewedLabel` whenever cement, steel, or brick supplier prices shift.
 *
 * NOTE: Figures below are Masvingo 2027 baseline benchmarks [PLACEHOLDER — confirm
 * against Multivate's latest signed BOQs before production launch].
 */
export const ESTIMATOR_CONFIG: EstimatorConfig = {
  version: "2027.1",
  currency: "USD",
  lastReviewedLabel: "Reviewed Q1 2027 · Masvingo supplier rates",
  validUntilDays: 30,
  volatilityNotice:
    "Material prices in Zimbabwe (cement, reinforcing steel, Chromadek roofing, and quarry aggregate) fluctuate monthly. This indicative range is valid for 30 days and becomes a fixed-price contract only after site inspection and a priced Bill of Quantities (BOQ).",
  assumptionsByType: {
    residential: [
      "Assumes level or mildly sloping stand in Masvingo urban/peri-urban zones with standard strip foundations.",
      "Includes substructure, superstructure brickwork, roof trusses & sheeting, plumbing/electrical first & second fix, and plastering.",
      "Excludes council plan approval fees, borehole drilling, solar backup installation, and perimeter boundary walls unless added in BOQ.",
    ],
    commercial: [
      "Assumes single or two-storey reinforced concrete frame or structural steel portal construction on serviced commercial land.",
      "Includes civil apron slab, commercial-grade glazing, fire compliance provisions, and standard three-phase distribution board.",
      "Excludes specialized industrial cold rooms, heavy crane gantries, and ZESA transformer upgrades.",
    ],
    renovations: [
      "Assumes structurally sound existing foundations verified during our pre-contract site survey.",
      "Includes controlled demolition, rubble cart-away, structural lintels/steel beams where opened up, plastering, and full finishes.",
      "Excludes hidden roof-truss timber replacement or underground sewer re-routing discovered post-strip-out.",
    ],
    "civil-works": [
      "Assumes standard Masvingo granite/sandy-clay subgrade without deep rock blasting.",
      "Includes earthworks compaction, base layers, precast kerbing or lined drains, and laboratory compaction testing.",
      "Excludes environmental impact assessment (EMA) statutory licensing and bulk municipal off-site connections.",
    ],
  },
  bands: {
    residential: [
      {
        sizeId: "res-2bed",
        label: "2-Bedroom Core Home",
        unitDescription: "85 – 115 m² gross floor area",
        approxAreaSqm: 100,
        ratesUsd: {
          basic: { min: 34000, max: 43000, weeksMin: 12, weeksMax: 16 },
          standard: { min: 45000, max: 58000, weeksMin: 14, weeksMax: 18 },
          premium: { min: 62000, max: 78000, weeksMin: 16, weeksMax: 22 },
        },
      },
      {
        sizeId: "res-3bed",
        label: "3-Bedroom Family Home",
        unitDescription: "130 – 175 m² gross floor area",
        approxAreaSqm: 155,
        ratesUsd: {
          basic: { min: 52000, max: 66000, weeksMin: 16, weeksMax: 20 },
          standard: { min: 68000, max: 88000, weeksMin: 18, weeksMax: 24 },
          premium: { min: 92000, max: 118000, weeksMin: 22, weeksMax: 28 },
        },
      },
      {
        sizeId: "res-4bed",
        label: "4-Bedroom Executive Home",
        unitDescription: "200 – 280 m² gross floor area",
        approxAreaSqm: 240,
        ratesUsd: {
          basic: { min: 82000, max: 104000, weeksMin: 20, weeksMax: 26 },
          standard: { min: 108000, max: 138000, weeksMin: 24, weeksMax: 30 },
          premium: { min: 145000, max: 188000, weeksMin: 28, weeksMax: 36 },
        },
      },
      {
        sizeId: "res-5plus",
        label: "5+ Bedroom Double-Storey / Cluster",
        unitDescription: "320 – 450+ m² gross floor area",
        approxAreaSqm: 380,
        ratesUsd: {
          basic: { min: 135000, max: 172000, weeksMin: 28, weeksMax: 36 },
          standard: { min: 178000, max: 230000, weeksMin: 32, weeksMax: 42 },
          premium: { min: 240000, max: 320000, weeksMin: 36, weeksMax: 48 },
        },
      },
    ],
    commercial: [
      {
        sizeId: "com-small",
        label: "Small Retail / Office Unit",
        unitDescription: "150 – 300 m² floorplate",
        approxAreaSqm: 225,
        ratesUsd: {
          basic: { min: 78000, max: 102000, weeksMin: 16, weeksMax: 22 },
          standard: { min: 108000, max: 142000, weeksMin: 20, weeksMax: 26 },
          premium: { min: 148000, max: 196000, weeksMin: 24, weeksMax: 32 },
        },
      },
      {
        sizeId: "com-medium",
        label: "Warehouse / Multi-Suite Block",
        unitDescription: "350 – 750 m² floorplate",
        approxAreaSqm: 550,
        ratesUsd: {
          basic: { min: 175000, max: 235000, weeksMin: 22, weeksMax: 30 },
          standard: { min: 245000, max: 325000, weeksMin: 26, weeksMax: 36 },
          premium: { min: 340000, max: 445000, weeksMin: 32, weeksMax: 44 },
        },
      },
      {
        sizeId: "com-large",
        label: "Commercial Plaza / Institutional Wing",
        unitDescription: "800 – 1,800 m² floorplate",
        approxAreaSqm: 1200,
        ratesUsd: {
          basic: { min: 380000, max: 510000, weeksMin: 34, weeksMax: 44 },
          standard: { min: 525000, max: 695000, weeksMin: 40, weeksMax: 52 },
          premium: { min: 720000, max: 960000, weeksMin: 46, weeksMax: 60 },
        },
      },
    ],
    renovations: [
      {
        sizeId: "ren-1-2",
        label: "1–2 Rooms (Kitchen / Bath Overhaul)",
        unitDescription: "25 – 55 m² interior scope",
        approxAreaSqm: 40,
        ratesUsd: {
          basic: { min: 8500, max: 13500, weeksMin: 4, weeksMax: 6 },
          standard: { min: 14000, max: 22000, weeksMin: 5, weeksMax: 8 },
          premium: { min: 23500, max: 36000, weeksMin: 7, weeksMax: 10 },
        },
      },
      {
        sizeId: "ren-3-5",
        label: "3–5 Rooms + Structural Opening",
        unitDescription: "65 – 130 m² remodeling & extensions",
        approxAreaSqm: 95,
        ratesUsd: {
          basic: { min: 21000, max: 31000, weeksMin: 8, weeksMax: 11 },
          standard: { min: 32500, max: 48000, weeksMin: 10, weeksMax: 14 },
          premium: { min: 50000, max: 74000, weeksMin: 12, weeksMax: 18 },
        },
      },
      {
        sizeId: "ren-full",
        label: "Full Property Modernization & Roof",
        unitDescription: "150 – 260 m² strip-out & rebuild",
        approxAreaSqm: 200,
        ratesUsd: {
          basic: { min: 44000, max: 62000, weeksMin: 12, weeksMax: 16 },
          standard: { min: 65000, max: 92000, weeksMin: 15, weeksMax: 20 },
          premium: { min: 96000, max: 135000, weeksMin: 18, weeksMax: 24 },
        },
      },
    ],
    "civil-works": [
      {
        sizeId: "civ-site",
        label: "Site Works, Paving & Boundary Drainage",
        unitDescription: "Up to 1,500 m² earthworks & concrete paving",
        approxAreaSqm: 1000,
        ratesUsd: {
          basic: { min: 28000, max: 42000, weeksMin: 6, weeksMax: 9 },
          standard: { min: 45000, max: 68000, weeksMin: 8, weeksMax: 12 },
          premium: { min: 72000, max: 105000, weeksMin: 10, weeksMax: 15 },
        },
      },
      {
        sizeId: "civ-road",
        label: "Access Road, Kerbing & Stormwater Culverts",
        unitDescription: "300m – 1km surfaced road & lined drains",
        approxAreaSqm: 3500,
        ratesUsd: {
          basic: { min: 95000, max: 140000, weeksMin: 12, weeksMax: 18 },
          standard: { min: 148000, max: 215000, weeksMin: 16, weeksMax: 24 },
          premium: { min: 225000, max: 320000, weeksMin: 20, weeksMax: 30 },
        },
      },
      {
        sizeId: "civ-bulk",
        label: "Subdivision Water, Sewer & Road Servicing",
        unitDescription: "20+ stands bulk civil infrastructure",
        approxAreaSqm: 12000,
        ratesUsd: {
          basic: { min: 240000, max: 340000, weeksMin: 24, weeksMax: 34 },
          standard: { min: 360000, max: 495000, weeksMin: 30, weeksMax: 42 },
          premium: { min: 520000, max: 740000, weeksMin: 36, weeksMax: 52 },
        },
      },
    ],
  },
};

export const FINISH_TIER_META = [
  {
    id: "basic" as const,
    label: "Basic",
    description: "Durable local facebrick or smooth plaster, Chromadek IBR roof, ceramic tiles, standard aluminum frames.",
  },
  {
    id: "standard" as const,
    label: "Standard",
    description: "Mid-spec porcelain tiles, granite worktops, concealed cisterns, architectural lighting, paved driveway.",
  },
  {
    id: "premium" as const,
    label: "Premium",
    description: "High-spec architectural glazing, custom joinery, designer sanitaryware, structural feature ceilings, solar-ready.",
  },
];

export const TIMELINE_META = [
  {
    id: "ready-now" as const,
    label: "Ready now (0–60 days)",
    description: "Stand owned or tender live. Looking for BOQ pricing and contractor mobilization.",
  },
  {
    id: "3-6-months" as const,
    label: "3–6 months",
    description: "Drawings in progress or finalizing budget before council submission.",
  },
  {
    id: "exploring" as const,
    label: "Exploring / Budgeting",
    description: "Benchmarking Masvingo build costs before purchasing land or approving capex.",
  },
];
