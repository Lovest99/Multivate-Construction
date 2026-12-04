import type { ProjectTypeSlug } from "./estimator";

export interface ServiceItem {
  slug: ProjectTypeSlug;
  indexLabel: string;
  name: string;
  shortSummary: string;
  heroSubheadline: string;
  typicalDuration: string;
  typicalBudgetBand: string;
  heroImage: string;
  heroImageAlt: string;
  scopeOfWork: string[];
  deliverables: string[];
  href: string;
  faqs: FaqItem[];
}

export type ProjectLocation = "Masvingo" | "Harare" | "Bulawayo";

export interface TestimonialData {
  quote: string;
  authorName: string;
  authorRole: string;
  organization: string;
  projectContext: string;
}

export interface CaseStudy {
  slug: string;
  title: string;
  type: ProjectTypeSlug;
  typeLabel: string;
  location: ProjectLocation;
  suburb: string;
  year: number;
  durationWeeks: number;
  budgetBand: string;
  areaOrScope: string;
  image: string;
  imageAlt: string;
  summary: string;
  challenge: string;
  outcome: string;
  scopeItems: string[];
  testimonial: TestimonialData;
  href: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  asOfDate: string;
}

export interface TrustCredential {
  id: string;
  authority: string;
  registrationNumber: string;
  category: string;
  statusLabel: string;
  verifyUrl: string;
  verifyLabel: string;
  description: string;
}

export interface MagnetResource {
  id: "boq-teardown" | "praz-checklist";
  slug: "boq-teardown" | "praz-tender-checklist";
  kicker: string;
  headline: string;
  summary: string;
  pageCountLabel: string;
  fileSizeLabel: string;
  updatedLabel: string;
  bullets: string[];
  fields: ("name" | "email" | "whatsapp" | "organization" | "projectType" | "tenderDeadline")[];
  nextStepTitle: string;
  nextStepBody: string;
  nextStepCtaLabel: string;
}
