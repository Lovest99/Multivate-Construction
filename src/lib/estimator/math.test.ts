import { describe, expect, it } from "vitest";
import { calculateRange, calculateTradeBreakdown } from "./math";
import { ESTIMATOR_CONFIG } from "../../content/estimator-config";
import type { FinishTier, ProjectTypeSlug } from "../../types/estimator";

describe("calculateRange", () => {
  const projectTypes: ProjectTypeSlug[] = ["residential", "commercial", "renovations", "civil-works"];
  const finishes: FinishTier[] = ["basic", "standard", "premium"];

  it("produces valid cost & duration ranges for every configured project type x size x finish", () => {
    for (const type of projectTypes) {
      const bands = ESTIMATOR_CONFIG.bands[type];
      expect(bands.length).toBeGreaterThan(0);

      for (const band of bands) {
        for (const finish of finishes) {
          const result = calculateRange(
            {
              type,
              size: band.sizeId,
              finish,
              timeline: "ready-now",
            },
            ESTIMATOR_CONFIG,
            new Date("2027-02-01T00:00:00.000Z")
          );

          expect(result.minUsd).toBeGreaterThan(0);
          expect(result.maxUsd).toBeGreaterThan(result.minUsd);
          expect(result.weeksMin).toBeGreaterThan(0);
          expect(result.weeksMax).toBeGreaterThanOrEqual(result.weeksMin);
          expect(result.validUntilDays).toBe(30);
          expect(result.validUntilIso).toBe("2027-03-03T00:00:00.000Z");
          expect(result.assumptions.length).toBeGreaterThan(0);
        }
      }
    }
  });

  it("produces trade breakdown allocations summing to 100% for every project type", () => {
    for (const type of projectTypes) {
      const trades = calculateTradeBreakdown({ type, minUsd: 100000, maxUsd: 140000 });
      const totalShare = trades.reduce((acc, t) => acc + t.sharePct, 0);
      expect(totalShare).toBe(100);
      for (const t of trades) {
        expect(t.minUsd).toBeGreaterThan(0);
        expect(t.maxUsd).toBeGreaterThanOrEqual(t.minUsd);
      }
    }
  });

  it("throws on invalid project type, size, or finish", () => {
    expect(() =>
      calculateRange(
        {
          type: "invalid" as ProjectTypeSlug,
          size: "res-3bed",
          finish: "standard",
          timeline: "ready-now",
        },
        ESTIMATOR_CONFIG
      )
    ).toThrow(/Invalid project type/);

    expect(() =>
      calculateRange(
        {
          type: "residential",
          size: "non-existent-size",
          finish: "standard",
          timeline: "ready-now",
        },
        ESTIMATOR_CONFIG
      )
    ).toThrow(/Invalid size/);

    expect(() =>
      calculateRange(
        {
          type: "residential",
          size: "res-3bed",
          finish: "luxury" as FinishTier,
          timeline: "ready-now",
        },
        ESTIMATOR_CONFIG
      )
    ).toThrow(/Invalid finish tier/);
  });
});
