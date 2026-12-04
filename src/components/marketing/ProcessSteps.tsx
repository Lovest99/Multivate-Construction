import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Camera, CheckCircle2, ClipboardCheck, Shield } from "lucide-react";
import { Container } from "../layout/Container";
import { Reveal } from "../ui/Reveal";

interface MilestoneStage {
  id: string;
  num: string;
  title: string;
  paymentPct: number;
  cumulativePct: number;
  timingLabel: string;
  inspectionGate: string;
  deliverables: string[];
  diasporaPack: string;
}

const MILESTONES: MilestoneStage[] = [
  {
    id: "substructure",
    num: "01",
    title: "Mobilization & Substructure",
    paymentPct: 25,
    cumulativePct: 25,
    timingLabel: "Weeks 1–4",
    inspectionGate: "Masvingo City Council trench bearing & damp-proof course (DPC) sign-off card",
    deliverables: [
      "Surveyed setting-out pegs & foundation trench excavation",
      "25MPa reinforced concrete strip/raft footings with 7-day cube test",
      "Brick foundation walls, compacted hardcore fill, polythene DPC & floor slab",
    ],
    diasporaPack:
      "Geo-tagged trench depth photos, cement/quarry delivery dockets, and signed council inspection sheet.",
  },
  {
    id: "wallplate",
    num: "02",
    title: "Superstructure to Wallplate",
    paymentPct: 25,
    cumulativePct: 50,
    timingLabel: "Weeks 5–9",
    inspectionGate: "Structural lintel, window frame plumb check & reinforced ring-beam verification",
    deliverables: [
      "Full load-bearing external & internal masonry in certified local bricks",
      "Reinforced concrete lintels, door frames & full-perimeter ring beam",
      "Structural steel I-beam installations for wide open-plan spans",
    ],
    diasporaPack:
      "3-minute continuous Friday WhatsApp walkthrough video showing room dimensions and spirit-level checks.",
  },
  {
    id: "roof-mep",
    num: "03",
    title: "Roofing & First-Fix MEP",
    paymentPct: 20,
    cumulativePct: 70,
    timingLabel: "Weeks 10–13",
    inspectionGate: "Roof truss tie-down inspection + pressurized plumbing & conduit chase test",
    deliverables: [
      "Engineered timber or steel roof trusses with 0.5mm Chromadek IBR sheeting",
      "Complete electrical conduit chasing, DB box & 5kVA solar-inverter pre-wiring",
      "Hot/cold PEX plumbing, concealed cisterns & pressure-tested waste lines",
    ],
    diasporaPack:
      "Roof sheet gauge micrometer photo, pressure-gauge hold reading, and electrical conduit layout map.",
  },
  {
    id: "finishes",
    num: "04",
    title: "Plaster, Ceilings & Finishes",
    paymentPct: 20,
    cumulativePct: 90,
    timingLabel: "Weeks 14–17",
    inspectionGate: "Client material board match check & wet-area waterproofing flood test",
    deliverables: [
      "Internal & external smooth cement plastering and rhino-board ceilings",
      "Aluminum window glazing, porcelain floor tiling & fitted kitchen joinery",
      "Sanitaryware mounting, interior/exterior weatherguard paint coats",
    ],
    diasporaPack:
      "Room-by-room finish inspection photos, tile alignment close-ups, and sanitaryware serial checklists.",
  },
  {
    id: "handover",
    num: "05",
    title: "Handover & Occupation",
    paymentPct: 10,
    cumulativePct: 100,
    timingLabel: "Week 18+",
    inspectionGate: "Zero-snag practical completion certificate & 12-month defects liability bond",
    deliverables: [
      "External interlocking driveway paving, drainage & site clearance",
      "Electrical Certificate of Compliance & Masvingo Council occupation sign-off",
      "Full key handover dossier + 12-month written structural defects warranty",
    ],
    diasporaPack:
      "Final snag-free HD walkthrough video, scanned council occupation certificate, and warranty deed.",
  },
];

export function ProcessSteps() {
  const [activeId, setActiveId] = useState<string>(MILESTONES[0].id);
  const shouldReduceMotion = useReducedMotion();
  const activeStage = MILESTONES.find((m) => m.id === activeId) ?? MILESTONES[0];

  return (
    <section
      aria-labelledby="process-heading"
      className="bg-[var(--color-ink)] py-14 lg:py-24 text-[#F7F4EE]"
    >
      <Container>
        <Reveal>
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl space-y-2.5">
              <p className="text-[var(--fs-micro)] font-mono-num font-semibold text-[#F06A42]">
                5-Stage Milestone Protection · Built for Local & Diaspora Owners
              </p>
              <h2
                id="process-heading"
                className="text-[var(--fs-h2)] font-bold text-white leading-tight"
              >
                Cashflow stays locked to verifiable physical progress
              </h2>
            </div>
            <p className="text-[var(--fs-small)] text-[#B8B2A8] max-w-[40ch]">
              Select any stage below to inspect the exact council sign-off gate and Friday WhatsApp
              reporting pack required before funds release.
            </p>
          </div>
        </Reveal>

        {/* Interactive 5-stage milestone tabs */}
        <div
          role="tablist"
          aria-label="5 construction payment stages"
          className="mt-8 grid grid-cols-2 gap-2 sm:grid-cols-5"
        >
          {MILESTONES.map((stage) => {
            const isSelected = stage.id === activeId;
            return (
              <button
                key={stage.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                aria-controls={`milestone-panel-${stage.id}`}
                id={`milestone-tab-${stage.id}`}
                onClick={() => setActiveId(stage.id)}
                className={`group flex flex-col justify-between rounded-[var(--radius-md)] border p-3.5 sm:p-4 text-left transition-colors cursor-pointer min-h-[86px] ${
                  isSelected
                    ? "border-[#F06A42] bg-[#1A1917] text-white"
                    : "border-white/15 bg-white/[0.02] text-[#B8B2A8] hover:border-white/35 hover:text-white"
                }`}
              >
                <div className="flex items-baseline justify-between gap-2">
                  <span
                    className={`font-mono-num text-[var(--fs-micro)] font-semibold ${
                      isSelected ? "text-[#F06A42]" : "text-[#8E8880]"
                    }`}
                  >
                    Stage {stage.num}
                  </span>
                  <span className="font-mono-num text-[var(--fs-small)] font-bold text-white">
                    {stage.paymentPct}%
                  </span>
                </div>
                <span className="mt-2 text-[var(--fs-micro)] sm:text-[var(--fs-small)] font-semibold leading-snug">
                  {stage.title}
                </span>
              </button>
            );
          })}
        </div>

        {/* Active Stage Inspection Dossier */}
        <div className="mt-5">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={activeStage.id}
              id={`milestone-panel-${activeStage.id}`}
              role="tabpanel"
              aria-labelledby={`milestone-tab-${activeStage.id}`}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
              transition={{ duration: 0.18, ease: [0.2, 0.8, 0.2, 1] }}
              className="rounded-[var(--radius-lg)] border border-white/15 bg-[#161513] p-6 sm:p-8"
            >
              {/* Top Cumulative Progress Rail */}
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/12 pb-5">
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-x-2 text-[var(--fs-micro)] font-mono-num text-[#B8B2A8]">
                    <span className="text-[#F06A42] font-semibold">
                      Stage {activeStage.num} of 05
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{activeStage.timingLabel}</span>
                    <span aria-hidden="true">·</span>
                    <span>Tranche: {activeStage.paymentPct}% of BOQ</span>
                  </div>
                  <h3 className="text-[var(--fs-h2)] font-bold text-white">
                    {activeStage.title}
                  </h3>
                </div>
                <div className="text-left sm:text-right">
                  <span className="block text-[11px] font-mono-num text-[#B8B2A8]">
                    Cumulative Build Completion
                  </span>
                  <span className="font-mono-num text-[var(--fs-h1)] font-bold leading-none text-white">
                    {activeStage.cumulativePct}%
                  </span>
                </div>
              </div>

              <div className="mt-4 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                <div
                  className="h-full rounded-full bg-[#C4441E] transition-[width] duration-[var(--dur-base)] ease-[var(--ease)]"
                  style={{ width: `${activeStage.cumulativePct}%` }}
                />
              </div>

              {/* 3-Column Stage Dossier */}
              <div className="mt-7 grid grid-cols-1 gap-6 lg:grid-cols-12">
                <div className="lg:col-span-6 space-y-3">
                  <h4 className="flex items-center gap-2 text-[var(--fs-small)] font-semibold text-white">
                    <ClipboardCheck className="h-4 w-4 text-[#F06A42]" aria-hidden="true" />
                    <span>Physical Works Executed in Stage {activeStage.num}</span>
                  </h4>
                  <ul className="space-y-2.5 text-[var(--fs-small)] text-[#D5CFC6]">
                    {activeStage.deliverables.map((item, i) => (
                      <li key={i} className="flex items-start gap-2.5">
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#4ADE80]"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="lg:col-span-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-1">
                  <div className="rounded-[var(--radius-md)] border border-white/12 bg-white/[0.03] p-4 space-y-1.5">
                    <h4 className="flex items-center gap-2 text-[var(--fs-micro)] font-mono-num font-semibold text-[#F06A42]">
                      <Shield className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>Mandatory Payment Release Gate</span>
                    </h4>
                    <p className="text-[var(--fs-small)] text-[#F7F4EE]">
                      {activeStage.inspectionGate}
                    </p>
                  </div>

                  <div className="rounded-[var(--radius-md)] border border-white/12 bg-white/[0.03] p-4 space-y-1.5">
                    <h4 className="flex items-center gap-2 text-[var(--fs-micro)] font-mono-num font-semibold text-[#4ADE80]">
                      <Camera className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>Friday Diaspora WhatsApp Verification Pack</span>
                    </h4>
                    <p className="text-[var(--fs-small)] text-[#D5CFC6]">
                      {activeStage.diasporaPack}
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </Container>
    </section>
  );
}
