import { z } from "zod";
import type { LeadField, MagnetId } from "../../types/forms";

/**
 * Zimbabwe mobile local digits (after +263 prefix).
 * Econet (77, 78), NetOne (71), Telecel (73), plus allocated 7[1-8] ranges.
 */
export const ZW_WHATSAPP_LOCAL_REGEX = /^7[1-8][0-9]{7}$/;

export function normalizeZwWhatsAppLocal(raw: string): string {
  const digits = raw.replace(/\D/g, "");
  if (digits.startsWith("263") && digits.length === 12) {
    return digits.slice(3);
  }
  if (digits.startsWith("0") && digits.length === 10) {
    return digits.slice(1);
  }
  return digits;
}

export const zwWhatsAppSchema = z
  .string()
  .trim()
  .transform((val) => normalizeZwWhatsAppLocal(val))
  .refine((val) => ZW_WHATSAPP_LOCAL_REGEX.test(val), {
    message: "Enter a valid 9-digit Zimbabwe mobile number starting with 71–78 (e.g. 772123456).",
  });

export const emailSchema = z
  .string()
  .trim()
  .min(1, "Email address is required.")
  .email("Enter a valid email address.");

export const estimatorGateSchema = z.object({
  name: z
    .string()
    .trim()
    .max(100, "Name must be 100 characters or fewer.")
    .optional()
    .or(z.literal("")),
  email: emailSchema,
  whatsapp: zwWhatsAppSchema,
  consent: z.literal(true, {
    message: "Please confirm privacy consent to receive your estimate.",
  }),
});

export type EstimatorGateInput = z.infer<typeof estimatorGateSchema>;

export function buildLeadSchema(
  fields: LeadField[],
  options: { requirePhone?: boolean; requireConsent?: boolean } = {}
) {
  const { requirePhone = false, requireConsent = true } = options;
  const shape: Record<string, z.ZodTypeAny> = {};

  for (const field of fields) {
    switch (field) {
      case "name":
        shape.name = z.string().trim().min(2, "Please enter your name.").max(100);
        break;
      case "email":
        shape.email = emailSchema;
        break;
      case "whatsapp":
        shape.whatsapp = requirePhone
          ? zwWhatsAppSchema
          : z
              .string()
              .trim()
              .optional()
              .or(z.literal(""))
              .transform((val) => (val ? normalizeZwWhatsAppLocal(val) : ""))
              .refine((val) => val === "" || ZW_WHATSAPP_LOCAL_REGEX.test(val), {
                message: "Enter a valid 9-digit Zimbabwe number (e.g. 772123456).",
              });
        break;
      case "projectType":
        shape.projectType = z.string().trim().min(1, "Select a project type.");
        break;
      case "location":
        shape.location = z.string().trim().min(2, "Enter your project city or suburb.").max(120);
        break;
      case "budgetBand":
        shape.budgetBand = z.string().trim().min(1, "Select an indicative budget band.");
        break;
      case "timeline":
        shape.timeline = z.string().trim().min(1, "Select your target start window.");
        break;
      case "organization":
        shape.organization = z.string().trim().min(2, "Enter your company or institution name.").max(140);
        break;
      case "tenderDeadline":
        shape.tenderDeadline = z.string().trim().max(60).optional().or(z.literal(""));
        break;
      case "message":
        shape.message = z.string().trim().max(1500, "Message must be under 1,500 characters.").optional().or(z.literal(""));
        break;
    }
  }

  if (requireConsent) {
    shape.consent = z.literal(true, {
      message: "Please confirm you accept our privacy policy.",
    });
  }

  return z.object(shape);
}

export const FORM_FIELD_REGISTRY: Record<string, { fields: LeadField[]; requirePhone: boolean }> = {
  contact: {
    fields: ["name", "email", "whatsapp", "projectType", "location", "budgetBand", "timeline", "message"],
    requirePhone: true,
  },
  "contact-home": {
    fields: ["name", "email", "whatsapp", "projectType", "message"],
    requirePhone: true,
  },
  "service-inline": {
    fields: ["email"],
    requirePhone: false,
  },
  "project-inline": {
    fields: ["email"],
    requirePhone: false,
  },
  estimator: {
    fields: ["email", "whatsapp"],
    requirePhone: true,
  },
  booking: {
    fields: ["name", "email", "whatsapp", "message"],
    requirePhone: true,
  },
};

export const MAGNET_FIELD_REGISTRY: Record<MagnetId, { fields: LeadField[]; requirePhone: boolean }> = {
  "boq-teardown": {
    fields: ["name", "email", "whatsapp", "projectType"],
    requirePhone: true,
  },
  "praz-checklist": {
    fields: ["name", "email", "whatsapp", "organization", "tenderDeadline"],
    requirePhone: true,
  },
};
