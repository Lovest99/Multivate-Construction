import { useMemo, useState } from "react";
import { ArrowUpRight, SlidersHorizontal } from "lucide-react";
import { useEstimatorStore } from "../../lib/estimator/store";
import { formatUsd } from "../../lib/estimator/math";
import type { FinishTier } from "../../types/estimator";
import { Container } from "../layout/Container";
import { Button } from "../ui/Button";
import { AnimatedNumber } from "../ui/AnimatedNumber";
import { Reveal } from "../ui/Reveal";

const RATE_PER_SQM: Record<FinishTier, { min: number; max: number; label: string; spec: string }> = {
  basic: {
    min: 380,
    max: 460,
    label: "Basic Functional",
    spec: "Local facebrick/plaster, 0.5mm Chromadek IBR, ceramic tiles, standard aluminum frames",
  },
  standard: {
    min: 510,
    max: 620,
    label: "Standard Executive",
    spec: "Large-format porcelain tiles, granite counters, concealed cisterns, paved driveway",
  },
  premium: {
    min: 690,
    max: 840,
    label: "Premium Architectural",
    spec: "Wide-span glazing, custom joinery, feature bulkheads, solar-inverter ready MEP",
  },
};

export function CostBenchmarkStrip() {
  const [areaSqm, setAreaSqm] = useState(220);
  const [finish, setFinish] = useState<FinishTier>("standard");
  const { setAnswer, goToStep } = useEstimatorStore();

  const calc = useMemo(() => {
    const rate = RATE_PER_SQM[finish];
    const minUsd = Math.round((areaSqm * rate.min) / 1000) * 1000;
    const maxUsd = Math.round((areaSqm * rate.max) / 1000) * 1000;
    const weeks = Math.max(12, Math.round(areaSqm / 11) + (finish === "premium" ? 4 : 2));
    // Standard Masvingo rule-of-thumb material quantities for instant QS credibility
    const cementBags = Math.round(areaSqm * 3.15);
    const commonBricks = Math.round((areaSqm * 118) / 500) * 500;
    return { minUsd, maxUsd, weeks, cementBags, commonBricks, rate };
  }, [areaSqm, finish]);

  const handleTransferToEstimator = () => {
    const sizeId =
      areaSqm <= 120
        ? "res-2bed"
        : areaSqm <= 185
          ? "res-3bed"
          : areaSqm <= 290
            ? "res-4bed"
            : "res-5plus";
    setAnswer("type", "residential");
    setAnswer("size", sizeId);
    setAnswer("finish", finish);
    goToStep("timeline");
    const el = document.getElementById("estimator");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <section
      aria-labelledby="benchmark-explorer-heading"
      className="border-y border-[var(--color-border)] bg-[var(--color-paper-deep)]/60 py-12 lg:py-16"
    >
      <Container>
        <Reveal>
          <div className="rounded-[var(--radius-md)] border border-[var(--color-border-strong)] bg-[var(--color-surface)] p-6 sm:p-8 lg:p-10 shadow-[var(--shadow-sm)]">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
              {/* Left: Interactive Controls */}
              <div className="lg:col-span-7 space-y-6">
                <div className="space-y-2">
                  <p className="inline-flex items-center gap-2 text-[var(--fs-micro)] font-mono-num font-semibold text-[var(--color-accent)]">
                    <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Instant Q1 2027 Masvingo Rate Explorer · No Gate</span>
                  </p>
                  <h2
                    id="benchmark-explorer-heading"
                    className="text-[var(--fs-h2)] font-bold text-[var(--color-ink)]"
                  >
                    Benchmark build cost & material quantities live
                  </h2>
                  <p className="text-[var(--fs-small)] text-[var(--color-muted)] max-w-[54ch]">
                    Drag floor area and switch specification to see real Masvingo per-m² rate bands,
                    estimated cement bags, and brick quantities before unlocking your full BOQ.
                  </p>
                </div>

                {/* Area Slider */}
                <div className="space-y-3">
                  <div className="flex items-baseline justify-between gap-4">
                    <label
                      htmlFor="masvingo-sqm-slider"
                      className="text-[var(--fs-small)] font-semibold text-[var(--color-ink)]"
                    >
                      Gross Floor Area
                    </label>
                    <span className="font-mono-num text-[var(--fs-h2)] font-bold leading-none text-[var(--color-ink)]">
                      {areaSqm} <span className="text-[var(--fs-small)] font-medium text-[var(--color-muted)]">m²</span>
                    </span>
                  </div>
                  <input
                    id="masvingo-sqm-slider"
                    type="range"
                    min={90}
                    max={420}
                    step={10}
                    value={areaSqm}
                    onChange={(e) => setAreaSqm(Number(e.target.value))}
                    className="w-full h-2 rounded-[2px] bg-[var(--color-paper-deep)] accent-[var(--color-brand)] cursor-pointer"
                  />
                  <div className="flex justify-between font-mono-num text-[11px] text-[var(--color-muted)]">
                    <span>90 m² (2-Bed)</span>
                    <span>160 m² (3-Bed)</span>
                    <span>240 m² (4-Bed)</span>
                    <span>420 m² (Double-Storey)</span>
                  </div>
                </div>

                {/* Spec Switcher */}
                <div className="space-y-2">
                  <span className="block text-[var(--fs-small)] font-semibold text-[var(--color-ink)]">
                    Finish Specification
                  </span>
                  <div
                    role="group"
                    aria-label="Finish specification tier"
                    className="grid grid-cols-3 gap-2"
                  >
                    {(["basic", "standard", "premium"] as const).map((tier) => {
                      const active = finish === tier;
                      return (
                        <button
                          key={tier}
                          type="button"
                          aria-pressed={active}
                          onClick={() => setFinish(tier)}
                          className={`min-h-[44px] rounded-[var(--radius-sm)] border px-3 py-2 text-left transition-colors cursor-pointer ${
                            active
                              ? "border-[var(--color-ink)] bg-[var(--color-ink)] text-white"
                              : "border-[var(--color-border)] bg-[var(--color-paper)] text-[var(--color-ink)] hover:border-[var(--color-ink)]"
                          }`}
                        >
                          <span className="block text-[var(--fs-small)] font-semibold capitalize">
                            {tier}
                          </span>
                          <span
                            className={`block font-mono-num text-[11px] ${
                              active ? "text-[#C9C1B4]" : "text-[var(--color-muted)]"
                            }`}
                          >
                            ${RATE_PER_SQM[tier].min}–${RATE_PER_SQM[tier].max}/m²
                          </span>
                        </button>
                      );
                    })}
                  </div>
                  <p className="text-[var(--fs-micro)] text-[var(--color-muted)]">
                    {calc.rate.spec}.
                  </p>
                </div>
              </div>

              {/* Right: High-Contrast Live Output Readout */}
              <div className="lg:col-span-5 rounded-[var(--radius-md)] bg-[var(--color-ink)] p-6 sm:p-7 text-[#F7F4EE] space-y-6">
                <div className="space-y-1.5 border-b border-white/15 pb-5">
                  <p className="font-mono-num text-[11px] text-[#B8B2A8]">
                    Indicative Turnkey Range · {areaSqm} m² {calc.rate.label}
                  </p>
                  <div className="font-mono-num text-[clamp(1.75rem,3vw,2.5rem)] font-bold leading-tight text-white">
                    <AnimatedNumber value={calc.minUsd} formatter={formatUsd} />
                    <span className="mx-1.5 text-[#C4441E]">–</span>
                    <AnimatedNumber value={calc.maxUsd} formatter={formatUsd} />
                  </div>
                </div>

                {/* Material & Programme Telemetry (QS Rule-of-Thumb) */}
                <dl className="grid grid-cols-3 gap-3 border-b border-white/15 pb-5">
                  <div>
                    <dt className="text-[11px] text-[#B8B2A8]">Est. Duration</dt>
                    <dd className="mt-1 font-mono-num text-[var(--fs-h3)] font-bold text-white">
                      <AnimatedNumber value={calc.weeks} formatter={(n) => `${Math.round(n)}w`} />
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[11px] text-[#B8B2A8]">Cement (50kg)</dt>
                    <dd className="mt-1 font-mono-num text-[var(--fs-h3)] font-bold text-white">
                      <AnimatedNumber value={calc.cementBags} formatter={(n) => `~${Math.round(n)}`} />
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[11px] text-[#B8B2A8]">Common Bricks</dt>
                    <dd className="mt-1 font-mono-num text-[var(--fs-h3)] font-bold text-white">
                      <AnimatedNumber
                        value={calc.commonBricks}
                        formatter={(n) => `${(Math.round(n / 100) / 10).toFixed(1)}k`}
                      />
                    </dd>
                  </div>
                </dl>

                <div className="space-y-3">
                  <Button
                    type="button"
                    variant="primary"
                    size="lg"
                    fullWidth
                    onClick={handleTransferToEstimator}
                  >
                    <span>Unlock Full BOQ Breakdown</span>
                    <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                  </Button>
                  <p className="text-[11px] text-[#B8B2A8] text-center">
                    Transfers your {areaSqm} m² {finish} spec directly into the 60-second estimator.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
