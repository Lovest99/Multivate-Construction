import type {
  EstimatorAnswers,
  EstimatorConfig,
  EstimatorResult,
  FinishTier,
  ProjectTypeSlug,
} from "../../types/estimator";

const VALID_TYPES: ReadonlySet<ProjectTypeSlug> = new Set([
  "residential",
  "commercial",
  "renovations",
  "civil-works",
]);

const VALID_FINISHES: ReadonlySet<FinishTier> = new Set(["basic", "standard", "premium"]);

export function calculateRange(
  answers: Pick<EstimatorAnswers, "type" | "size" | "finish" | "timeline">,
  config: EstimatorConfig,
  now: Date = new Date()
): EstimatorResult {
  if (!answers || typeof answers !== "object") {
    throw new Error("Estimator answers are required.");
  }

  if (!VALID_TYPES.has(answers.type)) {
    throw new Error(`Invalid project type: ${String(answers.type)}`);
  }

  if (!VALID_FINISHES.has(answers.finish)) {
    throw new Error(`Invalid finish tier: ${String(answers.finish)}`);
  }

  const typeBands = config.bands[answers.type];
  if (!typeBands || typeBands.length === 0) {
    throw new Error(`No rate bands configured for type: ${answers.type}`);
  }

  const band = typeBands.find((b) => b.sizeId === answers.size);
  if (!band) {
    throw new Error(`Invalid size "${String(answers.size)}" for project type "${answers.type}".`);
  }

  const rate = band.ratesUsd[answers.finish];
  if (!rate || rate.min <= 0 || rate.max < rate.min) {
    throw new Error(`Invalid rate band configuration for ${answers.type}/${answers.size}/${answers.finish}.`);
  }

  const validUntil = new Date(now.getTime() + config.validUntilDays * 24 * 60 * 60 * 1000);

  return {
    type: answers.type,
    sizeId: band.sizeId,
    sizeLabel: band.label,
    finish: answers.finish,
    timeline: answers.timeline,
    minUsd: rate.min,
    maxUsd: rate.max,
    weeksMin: rate.weeksMin,
    weeksMax: rate.weeksMax,
    validUntilIso: validUntil.toISOString(),
    validUntilDays: config.validUntilDays,
    assumptions: config.assumptionsByType[answers.type] ?? [],
    volatilityNotice: config.volatilityNotice,
  };
}

export function formatUsd(amount: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(amount);
}

export function formatUsdRange(min: number, max: number): string {
  return `${formatUsd(min)} – ${formatUsd(max)}`;
}

export interface TradeAllocation {
  code: string;
  label: string;
  sharePct: number;
  minUsd: number;
  maxUsd: number;
}

const TRADE_WEIGHTS: Record<
  ProjectTypeSlug,
  Array<{ code: string; label: string; sharePct: number }>
> = {
  residential: [
    { code: "01", label: "Prelims & Council Sign-Offs", sharePct: 6 },
    { code: "02", label: "Substructure & Concrete Slab", sharePct: 19 },
    { code: "03", label: "Superstructure Brickwork", sharePct: 24 },
    { code: "04", label: "Roof Trusses & Chromadek", sharePct: 15 },
    { code: "05", label: "Plumbing, Electrical & Solar Prep", sharePct: 13 },
    { code: "06", label: "Plaster, Ceilings & Finishes", sharePct: 23 },
  ],
  commercial: [
    { code: "01", label: "Prelims, HSE & PRAZ Bonds", sharePct: 8 },
    { code: "02", label: "Pad Foundations & Industrial Slab", sharePct: 22 },
    { code: "03", label: "RC Frame / Steel Portal Structure", sharePct: 28 },
    { code: "04", label: "Glazing, Shopfronts & Roofing", sharePct: 16 },
    { code: "05", label: "3-Phase Electrical, Fire & HVAC", sharePct: 14 },
    { code: "06", label: "Fit-Out, Paving & Apron Works", sharePct: 12 },
  ],
  renovations: [
    { code: "01", label: "Survey, Propping & Demolition", sharePct: 12 },
    { code: "02", label: "Structural Steel & Lintels", sharePct: 22 },
    { code: "03", label: "Masonry, Plaster & Ceilings", sharePct: 18 },
    { code: "04", label: "Plumbing & Rewire Upgrade", sharePct: 16 },
    { code: "05", label: "Kitchen, Tiling & Aluminum Doors", sharePct: 32 },
  ],
  "civil-works": [
    { code: "01", label: "Setting Out & Bulk Earthworks", sharePct: 18 },
    { code: "02", label: "G5/G4 Base Layers & Compaction", sharePct: 26 },
    { code: "03", label: "Surfacing / Heavy Interlock Paving", sharePct: 24 },
    { code: "04", label: "Kerbs, Box Culverts & Stone Drains", sharePct: 24 },
    { code: "05", label: "Lab Cube/DCP Testing & Handover", sharePct: 8 },
  ],
};

export function calculateTradeBreakdown(result: Pick<EstimatorResult, "type" | "minUsd" | "maxUsd">): TradeAllocation[] {
  const weights = TRADE_WEIGHTS[result.type] ?? TRADE_WEIGHTS.residential;
  return weights.map((w) => ({
    code: w.code,
    label: w.label,
    sharePct: w.sharePct,
    minUsd: Math.round((result.minUsd * w.sharePct) / 100 / 100) * 100,
    maxUsd: Math.round((result.maxUsd * w.sharePct) / 100 / 100) * 100,
  }));
}

