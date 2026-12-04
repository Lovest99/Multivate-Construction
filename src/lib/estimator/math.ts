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
