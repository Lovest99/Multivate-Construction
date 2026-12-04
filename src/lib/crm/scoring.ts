export type LeadTier = "hot" | "warm" | "nurture";

export interface LeadScoreInput {
  formId: string;
  projectType?: string;
  timeline?: string;
  budgetBand?: string;
  estimatedMinUsd?: number;
  hasWhatsApp?: boolean;
  organization?: string;
  magnetId?: string;
}

export interface LeadScoreResult {
  score: number;
  tier: LeadTier;
  recommendedRep: "commercial-contracts-desk" | "residential-qs-desk" | "nurture-sequence";
  reasons: string[];
}

export function scoreLead(input: LeadScoreInput): LeadScoreResult {
  let score = 0;
  const reasons: string[] = [];

  // Timeline urgency
  if (input.timeline === "ready-now") {
    score += 35;
    reasons.push("Ready to build within 60 days (+35)");
  } else if (input.timeline === "3-6-months") {
    score += 20;
    reasons.push("Planning within 3–6 months (+20)");
  } else if (input.timeline === "exploring") {
    score += 5;
    reasons.push("Early budgeting stage (+5)");
  }

  // Project value / type signal
  if (input.projectType === "commercial" || input.projectType === "civil-works") {
    score += 25;
    reasons.push("Commercial or civil contract scope (+25)");
  } else if (input.projectType === "residential") {
    score += 15;
    reasons.push("Turnkey residential build (+15)");
  } else if (input.projectType === "renovations") {
    score += 10;
    reasons.push("Renovation/extension scope (+10)");
  }

  // Estimated budget threshold
  const minUsd = input.estimatedMinUsd ?? parseBudgetFloor(input.budgetBand);
  if (minUsd >= 150000) {
    score += 25;
    reasons.push("Estimated scope >= $150k USD (+25)");
  } else if (minUsd >= 50000) {
    score += 15;
    reasons.push("Estimated scope >= $50k USD (+15)");
  } else if (minUsd > 0) {
    score += 5;
    reasons.push("Estimated scope < $50k USD (+5)");
  }

  // High-intent channels & institutional markers
  if (input.hasWhatsApp) {
    score += 10;
    reasons.push("Verified ZW WhatsApp provided (+10)");
  }

  if (input.organization && input.organization.trim().length > 1) {
    score += 15;
    reasons.push("Institutional/company procurement contact (+15)");
  }

  if (input.magnetId === "praz-checklist") {
    score += 15;
    reasons.push("PRAZ tender checklist requested (+15)");
  } else if (input.formId === "estimator") {
    score += 10;
    reasons.push("Completed 5-step cost estimator (+10)");
  }

  const tier: LeadTier = score >= 65 ? "hot" : score >= 35 ? "warm" : "nurture";

  const isCommercialPipeline =
    input.projectType === "commercial" ||
    input.projectType === "civil-works" ||
    input.magnetId === "praz-checklist" ||
    Boolean(input.organization);

  const recommendedRep =
    tier === "nurture"
      ? "nurture-sequence"
      : isCommercialPipeline
        ? "commercial-contracts-desk"
        : "residential-qs-desk";

  return { score, tier, recommendedRep, reasons };
}

function parseBudgetFloor(band?: string): number {
  if (!band) return 0;
  const lower = band.toLowerCase();
  if (lower.includes("250k+") || lower.includes("250,000")) return 250000;
  if (lower.includes("150k") || lower.includes("150,000")) return 150000;
  if (lower.includes("50k") || lower.includes("50,000")) return 50000;
  if (lower.includes("15k") || lower.includes("15,000")) return 15000;
  return 0;
}
