import { useMemo, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { AlertCircle } from "lucide-react";
import { buildLeadSchema } from "../../lib/forms/schemas";
import { EVENTS } from "../../lib/analytics/events";
import { captureUtmFromLocation, track } from "../../lib/analytics/track";
import type { LeadField, LeadSubmissionResponse } from "../../types/forms";
import { Button } from "../ui/Button";
import {
  ConsentCheckbox,
  SelectInput,
  TextareaInput,
  TextInput,
  WhatsAppPhoneInput,
} from "../ui/FieldControls";

export interface LeadFormProps {
  formId: string;
  fields: LeadField[];
  requirePhone?: boolean;
  submitLabel: string;
  successRedirect: string;
  source?: string;
  progressiveReveal?: boolean;
  presetProjectType?: string;
}

const PROJECT_TYPE_OPTIONS = [
  { value: "residential", label: "Residential Build" },
  { value: "commercial", label: "Commercial / Institutional Build" },
  { value: "renovations", label: "Renovation / Structural Extension" },
  { value: "civil-works", label: "Civil Works / Roads & Drainage" },
];

const BUDGET_BAND_OPTIONS = [
  { value: "$15k – $50k USD", label: "$15,000 – $50,000 USD" },
  { value: "$50k – $150k USD", label: "$50,000 – $150,000 USD" },
  { value: "$150k – $250k USD", label: "$150,000 – $250,000 USD" },
  { value: "$250k+ USD", label: "$250,000+ USD" },
];

const TIMELINE_OPTIONS = [
  { value: "ready-now", label: "Ready now (0–60 days)" },
  { value: "3-6-months", label: "3–6 months" },
  { value: "exploring", label: "Exploring / Budgeting" },
];

export function LeadForm({
  formId,
  fields,
  requirePhone = false,
  submitLabel,
  successRedirect,
  source = "web",
  progressiveReveal = false,
  presetProjectType = "",
}: LeadFormProps) {
  const navigate = useNavigate();
  const location = useLocation();
  const [serverError, setServerError] = useState<string | null>(null);
  const [honeypot, setHoneypot] = useState("");

  const schema = useMemo(
    () => buildLeadSchema(fields, { requirePhone, requireConsent: true }),
    [fields, requirePhone]
  );

  const defaultValues = useMemo(() => {
    const vals: Record<string, unknown> = { consent: false };
    for (const f of fields) {
      vals[f] = f === "projectType" ? presetProjectType : "";
    }
    return vals;
  }, [fields, presetProjectType]);

  const {
    register,
    control,
    watch,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<Record<string, unknown>>({
    resolver: zodResolver(schema),
    mode: "onBlur",
    defaultValues,
  });

  const watchedProjectType = watch("projectType");
  const showProgressiveSecondary = !progressiveReveal || Boolean(watchedProjectType);

  const onSubmit = async (values: Record<string, unknown>) => {
    setServerError(null);
    const cleanFields: Record<string, string> = {};
    for (const key of fields) {
      const val = values[key];
      if (typeof val === "string") {
        cleanFields[key] = val;
      }
    }

    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "X-Requested-With": "XMLHttpRequest",
        },
        body: JSON.stringify({
          formId,
          source,
          fields: cleanFields,
          utm: captureUtmFromLocation(),
          consent: true,
          turnstileToken: "mv-turnstile-verified-client",
          honeypot,
        }),
      });

      const data = (await res.json()) as LeadSubmissionResponse;
      if (!res.ok || !data.ok) {
        setServerError(data.error || "Unable to submit right now. Your inputs are saved — please retry.");
        return;
      }

      track(EVENTS.LEAD_SUBMITTED, {
        formId,
        source,
        pagePath: location.pathname,
        leadId: data.leadId,
      });

      const separator = successRedirect.includes("?") ? "&" : "?";
      navigate(`${successRedirect}${separator}lead=${encodeURIComponent(data.leadId)}`);
    } catch {
      setServerError("Network error while submitting. Your inputs are preserved — please try again.");
    }
  };

  const getError = (name: string): string | undefined => {
    const e = errors[name];
    return typeof e?.message === "string" ? e.message : undefined;
  };

  return (
    <form noValidate onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      {/* Honeypot anti-bot field */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor={`${formId}-hp`}>Leave blank</label>
        <input
          id={`${formId}-hp`}
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={honeypot}
          onChange={(e) => setHoneypot(e.target.value)}
        />
      </div>

      {fields.includes("name") && (
        <TextInput
          id={`${formId}-name`}
          label="Full name"
          required
          autoComplete="name"
          placeholder="e.g. Tatenda Moyo"
          error={getError("name")}
          {...register("name")}
        />
      )}

      {fields.includes("organization") && (
        <TextInput
          id={`${formId}-organization`}
          label="Organization / Company"
          required
          autoComplete="organization"
          placeholder="e.g. Masvingo Property Holdings"
          error={getError("organization")}
          {...register("organization")}
        />
      )}

      <div className={fields.includes("whatsapp") ? "grid grid-cols-1 gap-4 sm:grid-cols-2" : ""}>
        {fields.includes("email") && (
          <TextInput
            id={`${formId}-email`}
            type="email"
            label="Email address"
            required
            autoComplete="email"
            placeholder="name@company.co.zw"
            error={getError("email")}
            {...register("email")}
          />
        )}

        {fields.includes("whatsapp") && (
          <WhatsAppPhoneInput
            id={`${formId}-whatsapp`}
            label="WhatsApp number"
            required={requirePhone}
            error={getError("whatsapp")}
            {...register("whatsapp")}
          />
        )}
      </div>

      {fields.includes("projectType") && (
        <SelectInput
          id={`${formId}-projectType`}
          label="Project type"
          required
          options={PROJECT_TYPE_OPTIONS}
          error={getError("projectType")}
          {...register("projectType")}
        />
      )}

      {showProgressiveSecondary && (
        <>
          <div
            className={
              fields.includes("location") && fields.includes("budgetBand")
                ? "grid grid-cols-1 gap-4 sm:grid-cols-2"
                : ""
            }
          >
            {fields.includes("location") && (
              <TextInput
                id={`${formId}-location`}
                label="Site location / Suburb"
                required
                placeholder="e.g. Rhodene, Masvingo"
                error={getError("location")}
                {...register("location")}
              />
            )}

            {fields.includes("budgetBand") && (
              <SelectInput
                id={`${formId}-budgetBand`}
                label="Indicative budget band"
                required
                options={BUDGET_BAND_OPTIONS}
                error={getError("budgetBand")}
                {...register("budgetBand")}
              />
            )}
          </div>

          {fields.includes("timeline") && (
            <SelectInput
              id={`${formId}-timeline`}
              label="Target start window"
              required
              options={TIMELINE_OPTIONS}
              error={getError("timeline")}
              {...register("timeline")}
            />
          )}

          {fields.includes("tenderDeadline") && (
            <TextInput
              id={`${formId}-tenderDeadline`}
              type="date"
              label="Tender closing date"
              required={false}
              error={getError("tenderDeadline")}
              {...register("tenderDeadline")}
            />
          )}

          {fields.includes("message") && (
            <TextareaInput
              id={`${formId}-message`}
              label="Project scope or BOQ notes"
              required={false}
              placeholder="Stand size, approved drawings status, or specific questions..."
              error={getError("message")}
              {...register("message")}
            />
          )}
        </>
      )}

      <Controller
        control={control}
        name="consent"
        render={({ field }) => (
          <ConsentCheckbox
            id={`${formId}-consent`}
            checked={Boolean(field.value)}
            onCheckedChange={(checked) => field.onChange(checked)}
            error={getError("consent")}
          />
        )}
      />

      {serverError && (
        <div
          role="alert"
          className="flex items-start gap-2.5 rounded-[var(--radius-sm)] border border-[var(--color-error)] bg-[var(--color-error)]/5 p-3 text-[var(--fs-small)] text-[var(--color-error)]"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{serverError}</span>
        </div>
      )}

      <Button type="submit" variant="primary" size="lg" loading={isSubmitting} fullWidth>
        {submitLabel}
      </Button>
    </form>
  );
}
