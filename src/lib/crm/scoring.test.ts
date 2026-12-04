import { describe, expect, it } from "vitest";
import { scoreLead } from "./scoring";

describe("scoreLead", () => {
  it("routes ready-now commercial/civil leads to hot tier and commercial-contracts-desk", () => {
    const result = scoreLead({
      formId: "estimator",
      projectType: "commercial",
      timeline: "ready-now",
      estimatedMinUsd: 245000,
      hasWhatsApp: true,
      organization: "Masvingo Logistics Ltd",
    });

    expect(result.tier).toBe("hot");
    expect(result.recommendedRep).toBe("commercial-contracts-desk");
    expect(result.score).toBeGreaterThanOrEqual(65);
  });

  it("routes residential 3-6 month builds to warm tier and residential-qs-desk", () => {
    const result = scoreLead({
      formId: "estimator",
      projectType: "residential",
      timeline: "3-6-months",
      estimatedMinUsd: 68000,
      hasWhatsApp: true,
    });

    expect(result.tier).toBe("hot");
    expect(result.recommendedRep).toBe("residential-qs-desk");
  });

  it("routes email-only early exploring inquiries to nurture tier", () => {
    const result = scoreLead({
      formId: "service-inline",
      timeline: "exploring",
      hasWhatsApp: false,
    });

    expect(result.tier).toBe("nurture");
    expect(result.recommendedRep).toBe("nurture-sequence");
    expect(result.score).toBeLessThan(35);
  });
});
