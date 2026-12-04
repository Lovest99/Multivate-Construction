import { useEffect, useMemo, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { AlertCircle, CheckCircle2, FileText } from "lucide-react";
import { buildLeadSchema } from "../../lib/forms/schemas";
import { EVENTS } from "../../lib/analytics/events";
import { captureUtmFromLocation, track } from "../../lib/analytics/track";
import type { LeadField, MagnetId, MagnetSubmissionResponse } from "../../types/forms";
import { Button } from "../ui/Button";
import {
  ConsentCheckbox,
  SelectInput,
  TextInput,
  WhatsAppPhoneInput,
} from "../ui/FieldControls";

export interface MagnetGateProps {
  magnetId: MagnetId;
  headline: string;
  bullets: string[];
  fields: LeadField[];
  source?: string;
  layout?: "split" | "stacked";
  onSuccess?: () => void;
}

const PROJECT_TYPE_OPTIONS = [
  { value: "residential", label: "Residential Home" },
  { value: "commercial", label: "Commercial / Institutional" },
  { value: "renovations", label: "Renovation / Extension" },
  { value: "civil-works", label: "Civil Works / Infrastructure" },
];

export function MagnetGate({
  magnetId,
  headline,
  bullets,
  fields,
  source = "resources",
  layout = "split",
  onSuccess,
}: MagnetGateProps) {
  const navigate = useNavigate();
  const location = useLocation();
  const [serverError, setServerError] = useState<string | null>(null);
  const [honeypot, setHoneypot] = useState("");

  useEffect(() => {
    track(EVENTS.MAGNET_GATE_VIEW, {
      magnetId,
      source,
      pagePath: location.pathname,
    });
  }, [location.pathname, magnetId, source]);

  const schema = useMemo(
    () => buildLeadSchema(fields, { requirePhone: true, requireConsent: true }),
    [fields]
  );

  const defaultValues = useMemo(() => {
    const vals: Record<string, unknown> = { consent: false };
    for (const f of fields) vals[f] = "";
    return vals;
  }, [fields]);

  const {
    register,
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<Record<string, unknown>>({
    resolver: zodResolver(schema),
    mode: "onBlur",
    defaultValues,
  });

  const onSubmit = async (values: Record<string, unknown>) => {
    setServerError(null);
    const cleanFields: Record<string, string> = {};
    for (const key of fields) {
      const val = values[key];
      if (typeof val === "string") cleanFields[key] = val;
    }

    try {
      const res = await fetch("/api/magnet", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "X-Requested-With": "XMLHttpRequest",
        },
        body: JSON.stringify({
          magnetId,
          source,
          fields: cleanFields,
          utm: captureUtmFromLocation(),
          consent: true,
          turnstileToken: "mv-turnstile-verified-client",
          honeypot,
        }),
      });

      const data = (await res.json()) as MagnetSubmissionResponse;
      if (!res.ok || !data.ok) {
        setServerError(data.error || "Could not unlock the guide right now. Please retry.");
        return;
      }

      // Store signed 24h download link in sessionStorage for immediate access on thank-you page
      try {
        sessionStorage.setItem(
          `mv_magnet_dl_${magnetId}`,
          JSON.stringify({
            leadId: data.leadId,
            signedDownloadUrl: data.signedDownloadUrl,
            expiresAtIso: data.expiresAtIso,
          })
        );
      } catch {
        // Ignore session storage quota errors
      }

      track(EVENTS.LEAD_SUBMITTED, {
        formId: `magnet-${magnetId}`,
        magnetId,
        source,
        pagePath: location.pathname,
        leadId: data.leadId,
      });
      track(EVENTS.MAGNET_DOWNLOAD, {
        magnetId,
        source,
        pagePath: location.pathname,
        leadId: data.leadId,
      });

      onSuccess?.();
      navigate(data.redirect);
    } catch {
      setServerError("Network error while generating your signed download link. Please retry.");
    }
  };

  const getError = (name: string): string | undefined => {
    const e = errors[name];
    return typeof e?.message === "string" ? e.message : undefined;
  };

  return (
    <div
      className={
        layout === "split"
          ? "grid grid-cols-1 gap-8 lg:grid-cols-12 items-start"
          : "space-y-6"
      }
    >
      {/* Left: Value bullets */}
      <div className={layout === "split" ? "lg:col-span-6 space-y-4" : "space-y-4"}>
        <div className="inline-flex items-center gap-2 text-[var(--fs-micro)] font-mono-num font-semibold text-[var(--color-accent)]">
          <FileText className="h-4 w-4" aria-hidden="true" />
          <span>Signed 24-Hour Download · Zero Sales Call Gate</span>
        </div>
        <h2 className="text-[var(--fs-h2)] font-bold leading-tight text-[var(--color-ink)]">
          {headline}
        </h2>
        <ul className="space-y-3 pt-1">
          {bullets.map((bullet, idx) => (
            <li key={idx} className="flex items-start gap-2.5 text-[var(--fs-body)] text-[var(--color-muted)]">
              <CheckCircle2
                className="mt-1 h-4 w-4 shrink-0 text-[var(--color-accent)]"
                aria-hidden="true"
              />
              <span>{bullet}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Right: Gate form */}
      <div
        className={
          layout === "split"
            ? "lg:col-span-6 rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-surface)] p-5 sm:p-6"
            : "rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-surface)] p-5"
        }
      >
        <form noValidate onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div className="hidden" aria-hidden="true">
            <label htmlFor={`magnet-${magnetId}-hp`}>Leave blank</label>
            <input
              id={`magnet-${magnetId}-hp`}
              type="text"
              tabIndex={-1}
              autoComplete="off"
              value={honeypot}
              onChange={(e) => setHoneypot(e.target.value)}
            />
          </div>

          {fields.includes("name") && (
            <TextInput
              id={`magnet-${magnetId}-name`}
              label="Full name"
              required
              autoComplete="name"
              placeholder="e.g. Kudzai Moyo"
              error={getError("name")}
              {...register("name")}
            />
          )}

          {fields.includes("organization") && (
            <TextInput
              id={`magnet-${magnetId}-org`}
              label="Organization / Procurement Entity"
              required
              autoComplete="organization"
              placeholder="e.g. Masvingo Technical College"
              error={getError("organization")}
              {...register("organization")}
            />
          )}

          {fields.includes("email") && (
            <TextInput
              id={`magnet-${magnetId}-email`}
              type="email"
              label="Work or personal email"
              required
              autoComplete="email"
              placeholder="you@organization.co.zw"
              error={getError("email")}
              {...register("email")}
            />
          )}

          {fields.includes("whatsapp") && (
            <WhatsAppPhoneInput
              id={`magnet-${magnetId}-whatsapp`}
              label="WhatsApp number (Zimbabwe)"
              required
              hint="We deliver the signed link to your inbox & WhatsApp."
              error={getError("whatsapp")}
              {...register("whatsapp")}
            />
          )}

          {fields.includes("projectType") && (
            <SelectInput
              id={`magnet-${magnetId}-type`}
              label="Primary project type"
              required
              options={PROJECT_TYPE_OPTIONS}
              error={getError("projectType")}
              {...register("projectType")}
            />
          )}

          {fields.includes("tenderDeadline") && (
            <TextInput
              id={`magnet-${magnetId}-deadline`}
              type="date"
              label="Upcoming tender deadline"
              required={false}
              error={getError("tenderDeadline")}
              {...register("tenderDeadline")}
            />
          )}

          <Controller
            control={control}
            name="consent"
            render={({ field }) => (
              <ConsentCheckbox
                id={`magnet-${magnetId}-consent`}
                checked={Boolean(field.value)}
                onCheckedChange={(checked) => field.onChange(checked)}
                error={getError("consent")}
                label="Email me the 24-hour signed download link and send a copy on WhatsApp."
              />
            )}
          />

          {serverError && (
            <div
              role="alert"
              className="flex items-start gap-2 rounded-[var(--radius-sm)] border border-[var(--color-error)] bg-[var(--color-error)]/5 p-3 text-[var(--fs-small)] text-[var(--color-error)]"
            >
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{serverError}</span>
            </div>
          )}

          <Button type="submit" variant="primary" size="lg" loading={isSubmitting} fullWidth>
            Unlock Signed Download
          </Button>
        </form>
      </div>
    </div>
  );
}
