export type LeadField =
  | "name"
  | "email"
  | "whatsapp"
  | "projectType"
  | "location"
  | "budgetBand"
  | "timeline"
  | "organization"
  | "tenderDeadline"
  | "message";

export type MagnetId = "boq-teardown" | "praz-checklist";

export interface UtmParams {
  utm_source?: string;
  utm_medium?: string;
  utm_campaign?: string;
  utm_term?: string;
  utm_content?: string;
}

export interface LeadSubmissionPayload {
  formId: string;
  source: string;
  fields: Record<string, string>;
  utm: UtmParams;
  consent: boolean;
  turnstileToken: string;
  honeypot?: string;
}

export interface LeadSubmissionResponse {
  ok: boolean;
  leadId: string;
  scoreTier: "hot" | "warm" | "nurture";
  redirect: string;
  error?: string;
}

export interface MagnetSubmissionPayload {
  magnetId: MagnetId;
  source: string;
  fields: Record<string, string>;
  utm: UtmParams;
  consent: boolean;
  turnstileToken: string;
  honeypot?: string;
}

export interface MagnetSubmissionResponse {
  ok: boolean;
  leadId: string;
  redirect: string;
  signedDownloadUrl: string;
  expiresAtIso: string;
  error?: string;
}
