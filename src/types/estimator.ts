export type ProjectTypeSlug = "residential" | "commercial" | "renovations" | "civil-works";

export type FinishTier = "basic" | "standard" | "premium";

export type TimelineOption = "ready-now" | "3-6-months" | "exploring";

export type EstimatorStep = "type" | "size" | "finish" | "timeline" | "gate" | "result";

export interface EstimatorAnswers {
  type: ProjectTypeSlug;
  size: string;
  finish: FinishTier;
  timeline: TimelineOption;
  name?: string;
  email: string;
  whatsapp: string;
  consent: boolean;
}

export interface RateBand {
  sizeId: string;
  label: string;
  unitDescription: string;
  approxAreaSqm: number;
  ratesUsd: Record<FinishTier, { min: number; max: number; weeksMin: number; weeksMax: number }>;
}

export interface EstimatorConfig {
  version: string;
  currency: "USD";
  lastReviewedLabel: string;
  validUntilDays: number;
  volatilityNotice: string;
  assumptionsByType: Record<ProjectTypeSlug, string[]>;
  bands: Record<ProjectTypeSlug, RateBand[]>;
}

export interface EstimatorResult {
  type: ProjectTypeSlug;
  sizeId: string;
  sizeLabel: string;
  finish: FinishTier;
  timeline: TimelineOption;
  minUsd: number;
  maxUsd: number;
  weeksMin: number;
  weeksMax: number;
  validUntilIso: string;
  validUntilDays: number;
  assumptions: string[];
  volatilityNotice: string;
  leadId?: string;
}
