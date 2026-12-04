import type { MagnetResource } from "../types/marketing";

export const MAGNET_RESOURCES: Record<"boq-teardown" | "praz-checklist", MagnetResource> = {
  "boq-teardown": {
    id: "boq-teardown",
    slug: "boq-teardown",
    kicker: "Residential & Commercial Cost Guide",
    headline: "The 2027 Masvingo BOQ Teardown: Where 80% of Hidden Build Overruns Hide",
    summary:
      "A line-by-line annotation of a real 4-bedroom Masvingo Bill of Quantities showing exact cement, steel, labour, and provisional sum traps to audit before you sign any contractor quote.",
    pageCountLabel: "14-page annotated brief",
    fileSizeLabel: "420 KB download",
    updatedLabel: "Updated Q1 2027",
    bullets: [
      "Real line-item cost breakdown (substructure, masonry, roofing, MEP, finishes) at 2027 Masvingo supplier rates.",
      "The 7 provisional-sum loopholes informal contractors use to quote low upfront and inflate mid-build.",
      "Our exact 5-stage milestone payment schedule that keeps cashflow tied to council-inspected physical progress.",
    ],
    fields: ["name", "email", "whatsapp", "projectType"],
    nextStepTitle: "Reply with your stand size or drawings for a 15-minute BOQ sanity check",
    nextStepBody:
      "Your signed download link is active for 24 hours and has been queued to your email. If you already have drawings or a rival quote, reply to the email or message our Masvingo quantity surveyor on WhatsApp.",
    nextStepCtaLabel: "Send Your Project Size on WhatsApp",
  },
  "praz-checklist": {
    id: "praz-checklist",
    slug: "praz-tender-checklist",
    kicker: "Institutional & Commercial Procurement",
    headline: "2027 PRAZ & CIFOZ Construction Tender Readiness Checklist",
    summary:
      "Built for procurement officers, NGOs, schools, and commercial developers evaluating Zimbabwean construction contractors — verify compliance in 10 minutes before shortlisting.",
    pageCountLabel: "9-page audit checklist",
    fileSizeLabel: "310 KB download",
    updatedLabel: "Updated Q1 2027",
    bullets: [
      "Step-by-step verification guide for PRAZ Category C registration, CIFOZ status, ZIMRA ITF263, and NSSA clearance.",
      "Mandatory technical evaluation matrix: concrete cube testing, key personnel CVs, plant ownership, and retention clauses.",
      "Red-flag audit table to spot under-priced suicidal bids before awarding a commercial or civil works contract.",
    ],
    fields: ["name", "email", "whatsapp", "organization", "tenderDeadline"],
    nextStepTitle: "Book a 20-minute Tender Readiness & Site Walk Call",
    nextStepBody:
      "Your signed checklist link is ready below (valid 24 hours). If you have an active RFP, tender dossier, or capital project in Masvingo Province, schedule a commercial pre-qualification call with our contracts manager.",
    nextStepCtaLabel: "Book a Tender Readiness Call",
  },
};

export const MAGNET_LIST = Object.values(MAGNET_RESOURCES);
