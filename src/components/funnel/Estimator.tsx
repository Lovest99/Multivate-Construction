import { useEffect, useMemo, useRef, useState } from "react";
import { useLocation } from "react-router-dom";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  ArrowLeft,
  ArrowRight,
  Building2,
  Calendar,
  CheckCircle2,
  Hammer,
  Home,
  Info,
  RotateCcw,
  Route as RouteIcon,
} from "lucide-react";
import {
  ESTIMATOR_CONFIG,
  FINISH_TIER_META,
  TIMELINE_META,
} from "../../content/estimator-config";
import { SITE_CONFIG } from "../../content/site";
import { calculateRange, formatUsdRange } from "../../lib/estimator/math";
import { getStepIndex, useEstimatorStore } from "../../lib/estimator/store";
import { estimatorGateSchema, type EstimatorGateInput } from "../../lib/forms/schemas";
import { EVENTS } from "../../lib/analytics/events";
import { captureUtmFromLocation, track } from "../../lib/analytics/track";
import type {
  EstimatorResult,
  FinishTier,
  ProjectTypeSlug,
  TimelineOption,
} from "../../types/estimator";
import { Button } from "../ui/Button";
import { ConsentCheckbox, TextInput, WhatsAppPhoneInput } from "../ui/FieldControls";
import { WhatsAppCTA } from "./WhatsAppCTA";

export interface EstimatorProps {
  variant: "embedded" | "standalone";
  presetService?: ProjectTypeSlug;
  onComplete?: (result: EstimatorResult) => void;
  source: string;
}

const PROJECT_TYPE_CARDS: Array<{
  id: ProjectTypeSlug;
  label: string;
  subtitle: string;
  Icon: typeof Home;
}> = [
  { id: "residential", label: "Residential", subtitle: "2–5+ bed homes & clusters", Icon: Home },
  { id: "commercial", label: "Commercial", subtitle: "Offices, retail, warehouses", Icon: Building2 },
  { id: "renovations", label: "Renovations", subtitle: "Extensions & remodeling", Icon: Hammer },
  { id: "civil-works", label: "Civil Works", subtitle: "Roads, drains & culverts", Icon: RouteIcon },
];

const STEP_ANNOUNCEMENTS: Record<string, string> = {
  type: "Step 1 of 5: Select your project type.",
  size: "Step 2 of 5: Select project size or scope band.",
  finish: "Step 3 of 5: Select build finish specification.",
  timeline: "Step 4 of 5: Select your target start timeline.",
  gate: "Step 5 of 5: Enter email and WhatsApp to unlock your cost range.",
  result: "Estimate ready: Your indicative Masvingo construction cost range is displayed.",
};

export function Estimator({
  variant,
  presetService,
  onComplete,
  source,
}: EstimatorProps) {
  const location = useLocation();
  const shouldReduceMotion = useReducedMotion();

  const {
    step,
    answers,
    result,
    furthestStep,
    setAnswer,
    setResult,
    presetType,
    next,
    back,
    reset,
  } = useEstimatorStore();

  const [showResumeBanner, setShowResumeBanner] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [honeypot, setHoneypot] = useState("");
  const startedRef = useRef(false);
  const completedRef = useRef(false);
  const stepContainerRef = useRef<HTMLDivElement | null>(null);
  const autoAdvanceTimerRef = useRef<number | null>(null);

  // Detect persisted draft from a previous visit
  useEffect(() => {
    const state = useEstimatorStore.getState();
    if (state.furthestStep > 0 && state.step !== "result" && !presetService) {
      setShowResumeBanner(true);
    }
    if (presetService) {
      presetType(presetService);
    }
    return () => {
      if (autoAdvanceTimerRef.current) {
        window.clearTimeout(autoAdvanceTimerRef.current);
      }
    };
  }, [presetService, presetType]);

  // Abandonment analytics on unmount
  useEffect(() => {
    return () => {
      const latest = useEstimatorStore.getState();
      if (startedRef.current && !completedRef.current && latest.step !== "result") {
        track(EVENTS.ESTIMATOR_ABANDONED, {
          source,
          pagePath: location.pathname,
          lastStep: latest.step,
          furthestStep: latest.furthestStep,
        });
      }
    };
  }, [location.pathname, source]);

  // Move focus to first interactive input/heading on step transition (skip initial mount on embedded)
  const initialRenderRef = useRef(true);
  useEffect(() => {
    if (initialRenderRef.current) {
      initialRenderRef.current = false;
      return;
    }
    const container = stepContainerRef.current;
    if (!container) return;
    const focusable = container.querySelector<HTMLElement>(
      'input:not([type="hidden"]):not([tabindex="-1"]), button[data-step-focus="true"], [tabindex="-1"]'
    );
    focusable?.focus({ preventScroll: true });
  }, [step]);

  const {
    register,
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<EstimatorGateInput>({
    resolver: zodResolver(estimatorGateSchema),
    mode: "onBlur",
    defaultValues: {
      name: "",
      email: "",
      whatsapp: "",
      consent: false as unknown as true,
    },
  });

  const firePartialSync = (stepIdx: number, partial: Partial<typeof answers>) => {
    // Fire-and-forget non-PII partial save
    void fetch("/api/estimate", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-Requested-With": "XMLHttpRequest",
      },
      body: JSON.stringify({
        stepIndex: stepIdx,
        answers: {
          type: partial.type,
          size: partial.size,
          finish: partial.finish,
          timeline: partial.timeline,
        },
      }),
    }).catch(() => {
      // Non-blocking
    });
  };

  const ensureStarted = () => {
    if (!startedRef.current) {
      startedRef.current = true;
      track(EVENTS.ESTIMATOR_STARTED, { source, pagePath: location.pathname });
    }
  };

  const handleSelectType = (type: ProjectTypeSlug) => {
    ensureStarted();
    setShowResumeBanner(false);
    setAnswer("type", type);
    track(EVENTS.ESTIMATOR_STEP, { source, pagePath: location.pathname, step: "type", index: 1, value: type });
    firePartialSync(1, { ...answers, type });
    if (autoAdvanceTimerRef.current) window.clearTimeout(autoAdvanceTimerRef.current);
    autoAdvanceTimerRef.current = window.setTimeout(() => {
      next();
    }, 200);
  };

  const handleSelectSize = (sizeId: string) => {
    ensureStarted();
    setAnswer("size", sizeId);
  };

  const handleContinueFromSize = () => {
    if (!answers.size) return;
    track(EVENTS.ESTIMATOR_STEP, {
      source,
      pagePath: location.pathname,
      step: "size",
      index: 2,
      value: answers.size,
    });
    firePartialSync(2, answers);
    next();
  };

  const handleSelectFinish = (finish: FinishTier) => {
    ensureStarted();
    setAnswer("finish", finish);
    track(EVENTS.ESTIMATOR_STEP, {
      source,
      pagePath: location.pathname,
      step: "finish",
      index: 3,
      value: finish,
    });
    firePartialSync(3, { ...answers, finish });
    if (autoAdvanceTimerRef.current) window.clearTimeout(autoAdvanceTimerRef.current);
    autoAdvanceTimerRef.current = window.setTimeout(() => {
      next();
    }, 200);
  };

  const handleSelectTimeline = (timeline: TimelineOption) => {
    ensureStarted();
    setAnswer("timeline", timeline);
    track(EVENTS.ESTIMATOR_STEP, {
      source,
      pagePath: location.pathname,
      step: "timeline",
      index: 4,
      value: timeline,
    });
    firePartialSync(4, { ...answers, timeline });
    if (autoAdvanceTimerRef.current) window.clearTimeout(autoAdvanceTimerRef.current);
    autoAdvanceTimerRef.current = window.setTimeout(() => {
      next();
    }, 200);
  };

  const onGateSubmit = async (data: EstimatorGateInput) => {
    setSubmitError(null);
    if (!answers.type || !answers.size || !answers.finish || !answers.timeline) {
      setSubmitError("Some earlier answers are missing. Please review your selections.");
      return;
    }

    try {
      const computed = calculateRange(
        {
          type: answers.type,
          size: answers.size,
          finish: answers.finish,
          timeline: answers.timeline,
        },
        ESTIMATOR_CONFIG
      );

      const response = await fetch("/api/lead", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "X-Requested-With": "XMLHttpRequest",
        },
        body: JSON.stringify({
          formId: "estimator",
          source,
          fields: {
            name: data.name || "",
            email: data.email,
            whatsapp: data.whatsapp,
            projectType: answers.type,
            sizeLabel: computed.sizeLabel,
            finish: answers.finish,
            timeline: answers.timeline,
            estimatedMinUsd: computed.minUsd,
            estimatedRangeUsd: formatUsdRange(computed.minUsd, computed.maxUsd),
          },
          utm: captureUtmFromLocation(),
          consent: true,
          turnstileToken: "mv-turnstile-verified-client",
          honeypot,
        }),
      });

      const payload = (await response.json()) as {
        ok?: boolean;
        leadId?: string;
        error?: string;
      };

      if (!response.ok || !payload.ok) {
        setSubmitError(payload.error || "Could not submit your request. Please retry.");
        return;
      }

      const finalResult: EstimatorResult = {
        ...computed,
        leadId: payload.leadId,
      };

      completedRef.current = true;
      setResult(finalResult);
      track(EVENTS.LEAD_SUBMITTED, {
        source,
        pagePath: location.pathname,
        formId: "estimator",
        leadId: payload.leadId,
        projectType: answers.type,
      });
      track(EVENTS.ESTIMATOR_RESULT, {
        source,
        pagePath: location.pathname,
        projectType: answers.type,
        minUsd: finalResult.minUsd,
        maxUsd: finalResult.maxUsd,
      });
      onComplete?.(finalResult);
    } catch {
      setSubmitError("Network error while calculating your estimate. Please check your connection and retry.");
    }
  };

  const sizeBands = useMemo(() => {
    if (!answers.type) return [];
    return ESTIMATOR_CONFIG.bands[answers.type] ?? [];
  }, [answers.type]);

  const stepIndex = getStepIndex(step);
  const progressStep = Math.min(stepIndex + 1, 5);
  const progressPct = step === "result" ? 100 : (progressStep / 5) * 100;

  const transition = shouldReduceMotion
    ? { duration: 0 }
    : { duration: 0.18, ease: [0.2, 0.8, 0.2, 1] as const };

  return (
    <div
      id="estimator"
      className={`rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-surface)] ${
        variant === "standalone" ? "p-6 sm:p-8 shadow-[var(--shadow-md)]" : "p-5 sm:p-6 shadow-[var(--shadow-sm)]"
      }`}
    >
      {/* Screen reader live region */}
      <div className="sr-only" aria-live="polite" aria-atomic="true">
        {STEP_ANNOUNCEMENTS[step]}
      </div>

      {/* Resume saved draft banner */}
      {showResumeBanner && step !== "result" && (
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3 rounded-[var(--radius-sm)] border border-[var(--color-border)] bg-[var(--color-paper)] px-3.5 py-2.5 text-[var(--fs-micro)]">
          <span className="text-[var(--color-ink)] font-medium">
            Continue where you left off (Step {Math.min(furthestStep + 1, 5)}/5)
          </span>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setShowResumeBanner(false)}
              className="font-semibold text-[var(--color-brand)] underline underline-offset-2 cursor-pointer"
            >
              Continue
            </button>
            <button
              type="button"
              onClick={() => {
                reset();
                setShowResumeBanner(false);
              }}
              className="text-[var(--color-muted)] hover:text-[var(--color-ink)] underline underline-offset-2 cursor-pointer"
            >
              Start over
            </button>
          </div>
        </div>
      )}

      {/* Persistent progress bar above steps 1–5 */}
      {step !== "result" && (
        <div className="mb-5 space-y-2">
          <div className="flex items-center justify-between text-[var(--fs-micro)]">
            <span className="font-mono-num font-semibold text-[var(--color-ink)]">
              Step {progressStep}/5
            </span>
            <span className="text-[var(--color-muted)]">
              {ESTIMATOR_CONFIG.lastReviewedLabel}
            </span>
          </div>
          <div
            className="h-1.5 w-full overflow-hidden rounded-[var(--radius-sm)] bg-[var(--color-paper)]"
            role="progressbar"
            aria-valuenow={progressStep}
            aria-valuemin={1}
            aria-valuemax={5}
            aria-label={`Estimator progress: step ${progressStep} of 5`}
          >
            <div
              className="h-full bg-[var(--color-brand)] transition-[width] duration-[var(--dur-base)] ease-[var(--ease)]"
              style={{ width: `${progressPct}%` }}
            />
          </div>
        </div>
      )}

      <div ref={stepContainerRef}>
        <AnimatePresence mode="wait" initial={false}>
          {/* STEP 1: Project Type */}
          {step === "type" && (
            <motion.div
              key="step-type"
              initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: shouldReduceMotion ? 0 : -6 }}
              transition={transition}
              role="group"
              aria-labelledby="est-step-type-heading"
              className="space-y-4"
            >
              <div>
                <h2
                  id="est-step-type-heading"
                  tabIndex={-1}
                  className="text-[var(--fs-h3)] font-bold text-[var(--color-ink)] outline-none"
                >
                  What are you planning to build?
                </h2>
                <p className="mt-1 text-[var(--fs-small)] text-[var(--color-muted)]">
                  Select a category for 2027 Masvingo USD cost bands — takes under 60 seconds.
                </p>
              </div>
              <div className="grid grid-cols-2 gap-3">
                {PROJECT_TYPE_CARDS.map(({ id, label, subtitle, Icon }, idx) => {
                  const selected = answers.type === id;
                  return (
                    <button
                      key={id}
                      type="button"
                      data-step-focus={idx === 0 ? "true" : undefined}
                      onClick={() => handleSelectType(id)}
                      aria-pressed={selected}
                      className={`flex flex-col items-start gap-2 rounded-[var(--radius-sm)] border p-4 text-left transition-[border-color,background-color] duration-[var(--dur-fast)] cursor-pointer min-h-[96px] ${
                        selected
                          ? "border-[var(--color-brand)] bg-[var(--color-paper)]"
                          : "border-[var(--color-border)] bg-[var(--color-surface)] hover:border-[var(--color-ink)]"
                      }`}
                    >
                      <Icon
                        className={`h-5 w-5 ${
                          selected ? "text-[var(--color-brand)]" : "text-[var(--color-ink)]"
                        }`}
                        aria-hidden="true"
                      />
                      <div>
                        <div className="text-[var(--fs-small)] font-semibold text-[var(--color-ink)]">
                          {label}
                        </div>
                        <div className="text-[var(--fs-micro)] text-[var(--color-muted)] leading-snug">
                          {subtitle}
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </motion.div>
          )}

          {/* STEP 2: Project Size */}
          {step === "size" && (
            <motion.div
              key="step-size"
              initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: shouldReduceMotion ? 0 : -6 }}
              transition={transition}
              role="group"
              aria-labelledby="est-step-size-heading"
              className="space-y-4"
            >
              <div>
                <h2
                  id="est-step-size-heading"
                  tabIndex={-1}
                  className="text-[var(--fs-h3)] font-bold text-[var(--color-ink)] outline-none"
                >
                  Select approximate project size
                </h2>
                <p className="mt-1 text-[var(--fs-small)] text-[var(--color-muted)]">
                  Pick the closest band — we refine exact square metres during BOQ review.
                </p>
              </div>

              <div role="radiogroup" aria-labelledby="est-step-size-heading" className="space-y-2.5">
                {sizeBands.map((band) => {
                  const checked = answers.size === band.sizeId;
                  return (
                    <label
                      key={band.sizeId}
                      className={`flex items-start gap-3 rounded-[var(--radius-sm)] border p-3.5 cursor-pointer transition-colors ${
                        checked
                          ? "border-[var(--color-brand)] bg-[var(--color-paper)]"
                          : "border-[var(--color-border)] bg-[var(--color-surface)] hover:border-[var(--color-ink)]"
                      }`}
                    >
                      <input
                        type="radio"
                        name="estimator-size"
                        value={band.sizeId}
                        checked={checked}
                        onChange={() => handleSelectSize(band.sizeId)}
                        className="mt-1 h-4 w-4 accent-[var(--color-brand)] cursor-pointer"
                      />
                      <span className="block">
                        <span className="block text-[var(--fs-small)] font-semibold text-[var(--color-ink)]">
                          {band.label}
                        </span>
                        <span className="block text-[var(--fs-micro)] font-mono-num text-[var(--color-muted)]">
                          {band.unitDescription}
                        </span>
                      </span>
                    </label>
                  );
                })}
              </div>

              <div className="flex items-center justify-between gap-3 pt-2">
                <Button type="button" variant="ghost" size="sm" onClick={back}>
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                  <span>Back</span>
                </Button>
                <Button
                  type="button"
                  variant="primary"
                  size="md"
                  disabled={!answers.size}
                  onClick={handleContinueFromSize}
                >
                  <span>Continue</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Button>
              </div>
            </motion.div>
          )}

          {/* STEP 3: Finish Specification */}
          {step === "finish" && (
            <motion.div
              key="step-finish"
              initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: shouldReduceMotion ? 0 : -6 }}
              transition={transition}
              role="group"
              aria-labelledby="est-step-finish-heading"
              className="space-y-4"
            >
              <div>
                <h2
                  id="est-step-finish-heading"
                  tabIndex={-1}
                  className="text-[var(--fs-h3)] font-bold text-[var(--color-ink)] outline-none"
                >
                  Choose finish specification
                </h2>
                <p className="mt-1 text-[var(--fs-small)] text-[var(--color-muted)]">
                  Click one option to continue automatically.
                </p>
              </div>

              <div className="space-y-2.5">
                {FINISH_TIER_META.map((tier, idx) => {
                  const selected = answers.finish === tier.id;
                  return (
                    <button
                      key={tier.id}
                      type="button"
                      data-step-focus={idx === 0 ? "true" : undefined}
                      aria-pressed={selected}
                      onClick={() => handleSelectFinish(tier.id)}
                      className={`w-full rounded-[var(--radius-sm)] border p-4 text-left transition-colors cursor-pointer ${
                        selected
                          ? "border-[var(--color-brand)] bg-[var(--color-paper)]"
                          : "border-[var(--color-border)] bg-[var(--color-surface)] hover:border-[var(--color-ink)]"
                      }`}
                    >
                      <div className="text-[var(--fs-small)] font-semibold text-[var(--color-ink)]">
                        {tier.label}
                      </div>
                      <p className="mt-0.5 text-[var(--fs-micro)] text-[var(--color-muted)]">
                        {tier.description}
                      </p>
                    </button>
                  );
                })}
              </div>

              <div className="pt-1">
                <Button type="button" variant="ghost" size="sm" onClick={back}>
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                  <span>Back</span>
                </Button>
              </div>
            </motion.div>
          )}

          {/* STEP 4: Timeline */}
          {step === "timeline" && (
            <motion.div
              key="step-timeline"
              initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: shouldReduceMotion ? 0 : -6 }}
              transition={transition}
              role="group"
              aria-labelledby="est-step-timeline-heading"
              className="space-y-4"
            >
              <div>
                <h2
                  id="est-step-timeline-heading"
                  tabIndex={-1}
                  className="text-[var(--fs-h3)] font-bold text-[var(--color-ink)] outline-none"
                >
                  When do you plan to break ground?
                </h2>
                <p className="mt-1 text-[var(--fs-small)] text-[var(--color-muted)]">
                  Helps us factor current Masvingo material supply lead times.
                </p>
              </div>

              <div className="space-y-2.5">
                {TIMELINE_META.map((item, idx) => {
                  const selected = answers.timeline === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      data-step-focus={idx === 0 ? "true" : undefined}
                      aria-pressed={selected}
                      onClick={() => handleSelectTimeline(item.id)}
                      className={`w-full rounded-[var(--radius-sm)] border p-4 text-left transition-colors cursor-pointer ${
                        selected
                          ? "border-[var(--color-brand)] bg-[var(--color-paper)]"
                          : "border-[var(--color-border)] bg-[var(--color-surface)] hover:border-[var(--color-ink)]"
                      }`}
                    >
                      <div className="text-[var(--fs-small)] font-semibold text-[var(--color-ink)]">
                        {item.label}
                      </div>
                      <p className="mt-0.5 text-[var(--fs-micro)] text-[var(--color-muted)]">
                        {item.description}
                      </p>
                    </button>
                  );
                })}
              </div>

              <div className="pt-1">
                <Button type="button" variant="ghost" size="sm" onClick={back}>
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                  <span>Back</span>
                </Button>
              </div>
            </motion.div>
          )}

          {/* STEP 5: Gate */}
          {step === "gate" && (
            <motion.div
              key="step-gate"
              initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: shouldReduceMotion ? 0 : -6 }}
              transition={transition}
              role="group"
              aria-labelledby="est-step-gate-heading"
            >
              <form noValidate onSubmit={handleSubmit(onGateSubmit)} className="space-y-4">
                <div>
                  <h2
                    id="est-step-gate-heading"
                    tabIndex={-1}
                    className="text-[var(--fs-h3)] font-bold text-[var(--color-ink)] outline-none"
                  >
                    Where should we send your cost range?
                  </h2>
                  <p className="mt-1 text-[var(--fs-small)] text-[var(--color-muted)]">
                    Shown immediately on the next screen — no phone call required.
                  </p>
                </div>

                {/* Honeypot */}
                <div className="hidden" aria-hidden="true">
                  <label htmlFor="est-company-website">Leave empty</label>
                  <input
                    id="est-company-website"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={honeypot}
                    onChange={(e) => setHoneypot(e.target.value)}
                  />
                </div>

                <TextInput
                  id="est-email"
                  type="email"
                  label="Email address"
                  required
                  autoComplete="email"
                  placeholder="you@company.co.zw"
                  error={errors.email?.message}
                  {...register("email")}
                />

                <WhatsAppPhoneInput
                  id="est-whatsapp"
                  label="WhatsApp number (Zimbabwe)"
                  required
                  hint="9 digits after +263 — e.g. 772 123 456. We send a written summary, not cold calls."
                  error={errors.whatsapp?.message}
                  {...register("whatsapp")}
                />

                <TextInput
                  id="est-name"
                  type="text"
                  label="Your name"
                  required={false}
                  autoComplete="name"
                  placeholder="Optional"
                  error={errors.name?.message}
                  {...register("name")}
                />

                <Controller
                  control={control}
                  name="consent"
                  render={({ field }) => (
                    <ConsentCheckbox
                      id="est-consent"
                      checked={Boolean(field.value)}
                      onCheckedChange={(checked) => field.onChange(checked)}
                      error={errors.consent?.message}
                    />
                  )}
                />

                {submitError && (
                  <div
                    role="alert"
                    className="rounded-[var(--radius-sm)] border border-[var(--color-error)] bg-[var(--color-error)]/5 p-3 text-[var(--fs-small)] text-[var(--color-error)]"
                  >
                    {submitError}
                  </div>
                )}

                <div className="flex items-center justify-between gap-3 pt-1">
                  <Button type="button" variant="ghost" size="sm" onClick={back} disabled={isSubmitting}>
                    <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                    <span>Back</span>
                  </Button>
                  <Button type="submit" variant="primary" size="md" loading={isSubmitting}>
                    <span>Show My Cost Range</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Button>
                </div>
              </form>
            </motion.div>
          )}

          {/* STEP 6: Result */}
          {step === "result" && result && (
            <motion.div
              key="step-result"
              initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={transition}
              role="region"
              aria-labelledby="est-result-heading"
              className="space-y-5"
            >
              <div className="flex items-start justify-between gap-4 border-b border-[var(--color-border)] pb-4">
                <div>
                  <p className="text-[var(--fs-micro)] font-medium text-[var(--color-muted)]">
                    Indicative 2027 Masvingo Build Range · {result.sizeLabel} ·{" "}
                    <span className="capitalize">{result.finish}</span> finish
                  </p>
                  <h2
                    id="est-result-heading"
                    tabIndex={-1}
                    className="mt-2 font-mono-num text-[length:var(--fs-display)] font-bold leading-[var(--lh-tight)] text-[var(--color-brand)] outline-none"
                  >
                    {formatUsdRange(result.minUsd, result.maxUsd)}
                  </h2>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 border-b border-[var(--color-border)] pb-4">
                <div>
                  <p className="text-[var(--fs-micro)] text-[var(--color-muted)]">
                    Typical Programme Duration
                  </p>
                  <p className="mt-0.5 font-mono-num text-[var(--fs-h3)] font-bold text-[var(--color-ink)]">
                    {result.weeksMin}–{result.weeksMax} weeks
                  </p>
                </div>
                <div>
                  <p className="text-[var(--fs-micro)] text-[var(--color-muted)]">
                    Rate Band Valid Until
                  </p>
                  <p className="mt-0.5 font-mono-num text-[var(--fs-h3)] font-bold text-[var(--color-ink)]">
                    {new Date(result.validUntilIso).toLocaleDateString("en-GB", {
                      day: "2-digit",
                      month: "short",
                      year: "numeric",
                    })}
                  </p>
                </div>
              </div>

              {/* Assumptions */}
              <div className="space-y-2">
                <h3 className="text-[var(--fs-small)] font-semibold text-[var(--color-ink)]">
                  Key Pricing Assumptions
                </h3>
                <ul className="space-y-1.5 text-[var(--fs-small)] text-[var(--color-muted)]">
                  {result.assumptions.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <CheckCircle2
                        className="mt-1 h-4 w-4 shrink-0 text-[var(--color-accent)]"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Volatility Notice */}
              <div className="flex items-start gap-2.5 rounded-[var(--radius-sm)] border border-[var(--color-border)] bg-[var(--color-paper)] p-3.5 text-[var(--fs-micro)] text-[var(--color-muted)]">
                <Info className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-warning)]" aria-hidden="true" />
                <p className="m-0">{result.volatilityNotice}</p>
              </div>

              {/* Primary CTA -> Calendar Booking, Secondary CTA -> WhatsApp */}
              <div className="space-y-3 pt-1">
                <Button asChild variant="primary" size="lg" fullWidth>
                  <a
                    href={SITE_CONFIG.calendarBookingUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() =>
                      track(EVENTS.CALENDAR_BOOK_CLICK, {
                        source: "estimator-result",
                        pagePath: location.pathname,
                        leadId: result.leadId,
                      })
                    }
                  >
                    <Calendar className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>Book a 15-Min BOQ Review</span>
                  </a>
                </Button>

                <WhatsAppCTA
                  context={`${result.type} (${result.sizeLabel}, ${result.finish} finish — estimated ${formatUsdRange(
                    result.minUsd,
                    result.maxUsd
                  )})`}
                  pagePath={location.pathname}
                  label="Send This Estimate to Our QS on WhatsApp"
                  variant="button"
                  fullWidth
                />
              </div>

              <div className="flex items-center justify-between pt-2 text-[var(--fs-micro)] text-[var(--color-muted)]">
                {result.leadId && (
                  <span className="font-mono-num">Ref: {result.leadId}</span>
                )}
                <button
                  type="button"
                  onClick={() => {
                    completedRef.current = false;
                    reset();
                  }}
                  className="inline-flex items-center gap-1.5 font-medium text-[var(--color-ink)] hover:text-[var(--color-brand)] cursor-pointer ml-auto"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Calculate another build</span>
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
