import { useMemo, useState } from "react";
import { useLocation } from "react-router-dom";
import * as DialogPrimitive from "@radix-ui/react-dialog";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Calendar, CheckCircle2, Clock, Download, MapPin, Video, X } from "lucide-react";
import { z } from "zod";
import { emailSchema, zwWhatsAppSchema } from "../../lib/forms/schemas";
import { EVENTS } from "../../lib/analytics/events";
import { captureUtmFromLocation, track } from "../../lib/analytics/track";
import { Button } from "../ui/Button";
import { ConsentCheckbox, TextInput, WhatsAppPhoneInput } from "../ui/FieldControls";

interface BookingDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  mode?: "boq-review" | "tender-call";
  contextSummary?: string;
  source?: string;
}

const TIME_SLOTS = ["08:30 CAT", "10:30 CAT", "14:00 CAT", "15:30 CAT"] as const;

const FORMAT_OPTIONS = [
  { id: "whatsapp-video", label: "WhatsApp / Video Call", Icon: Video },
  { id: "masvingo-office", label: "Masvingo Office", Icon: MapPin },
] as const;

const bookingFormSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name.").max(100),
  email: emailSchema,
  whatsapp: zwWhatsAppSchema,
  consent: z.literal(true, {
    message: "Please confirm you want to receive booking confirmation.",
  }),
});

type BookingFormValues = z.infer<typeof bookingFormSchema>;

function getUpcomingWeekdays(count = 5): Array<{ iso: string; dayLabel: string; dateLabel: string }> {
  const days: Array<{ iso: string; dayLabel: string; dateLabel: string }> = [];
  const cursor = new Date();
  cursor.setDate(cursor.getDate() + 1);
  while (days.length < count) {
    const dow = cursor.getDay();
    if (dow !== 0 && dow !== 6) {
      days.push({
        iso: cursor.toISOString().split("T")[0],
        dayLabel: cursor.toLocaleDateString("en-GB", { weekday: "short" }),
        dateLabel: cursor.toLocaleDateString("en-GB", { day: "2-digit", month: "short" }),
      });
    }
    cursor.setDate(cursor.getDate() + 1);
  }
  return days;
}

function downloadIcsFile(params: {
  title: string;
  dateIso: string;
  timeSlot: string;
  formatLabel: string;
  referenceId: string;
}) {
  const [hh, mm] = params.timeSlot.replace(" CAT", "").split(":");
  const compactDate = params.dateIso.replace(/-/g, "");
  const startStamp = `${compactDate}T${hh}${mm}00`;
  const endHour = String(Number(hh)).padStart(2, "0");
  const endMin = String(Number(mm) + 20).padStart(2, "0");
  const endStamp = `${compactDate}T${endHour}${endMin}00`;

  const ics = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Multivate Construction//Masvingo Booking//EN",
    "BEGIN:VEVENT",
    `UID:${params.referenceId}@multivate.co.zw`,
    `DTSTART:${startStamp}`,
    `DTEND:${endStamp}`,
    `SUMMARY:${params.title} — Multivate Construction`,
    `DESCRIPTION:Format: ${params.formatLabel}. Reference: ${params.referenceId}. Masvingo Estimating Desk.`,
    "LOCATION:Stand 482, Josiah Tongogara Avenue, Masvingo, Zimbabwe",
    "END:VEVENT",
    "END:VCALENDAR",
  ].join("\r\n");

  const blob = new Blob([ics], { type: "text/calendar;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `Multivate-Booking-${params.dateIso}.ics`;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}

export function BookingDialog({
  open,
  onOpenChange,
  mode = "boq-review",
  contextSummary = "",
  source = "booking-dialog",
}: BookingDialogProps) {
  const location = useLocation();
  const weekdays = useMemo(() => getUpcomingWeekdays(5), []);
  const [selectedDate, setSelectedDate] = useState(weekdays[0]?.iso ?? "");
  const [selectedTime, setSelectedTime] = useState<string>(TIME_SLOTS[1]);
  const [selectedFormat, setSelectedFormat] = useState<string>(FORMAT_OPTIONS[0].id);
  const [confirmedRef, setConfirmedRef] = useState<string | null>(null);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const title =
    mode === "tender-call"
      ? "Book a 20-Min Tender Readiness Call"
      : "Book a 15-Min BOQ Review";

  const {
    register,
    control,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<BookingFormValues>({
    resolver: zodResolver(bookingFormSchema),
    mode: "onBlur",
    defaultValues: {
      name: "",
      email: "",
      whatsapp: "",
      consent: false as unknown as true,
    },
  });

  const handleClose = (nextOpen: boolean) => {
    if (!nextOpen) {
      setConfirmedRef(null);
      setSubmitError(null);
    }
    onOpenChange(nextOpen);
  };

  const onSubmit = async (data: BookingFormValues) => {
    setSubmitError(null);
    const formatLabel =
      FORMAT_OPTIONS.find((f) => f.id === selectedFormat)?.label ?? "WhatsApp / Video Call";

    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "X-Requested-With": "XMLHttpRequest",
        },
        body: JSON.stringify({
          formId: "booking",
          source,
          fields: {
            name: data.name,
            email: data.email,
            whatsapp: data.whatsapp,
            message: `${title} · ${selectedDate} at ${selectedTime} (${formatLabel})${
              contextSummary ? ` · ${contextSummary}` : ""
            }`,
          },
          utm: captureUtmFromLocation(),
          consent: true,
          turnstileToken: "mv-turnstile-verified-client",
        }),
      });
      const payload = (await res.json()) as { ok?: boolean; leadId?: string; error?: string };
      if (!res.ok || !payload.ok) {
        setSubmitError(payload.error || "Could not confirm your slot. Please retry.");
        return;
      }

      const refId = payload.leadId || `mv_bk_${Date.now().toString(36)}`;
      setConfirmedRef(refId);
      track(EVENTS.CALENDAR_BOOK_CLICK, {
        source,
        pagePath: location.pathname,
        mode,
        date: selectedDate,
        time: selectedTime,
        leadId: refId,
      });
      track(EVENTS.LEAD_SUBMITTED, {
        formId: "booking",
        source,
        pagePath: location.pathname,
        leadId: refId,
      });
      reset();
    } catch {
      setSubmitError("Network error while scheduling. Please try again.");
    }
  };

  const selectedDayObj = weekdays.find((d) => d.iso === selectedDate);
  const formatLabel =
    FORMAT_OPTIONS.find((f) => f.id === selectedFormat)?.label ?? "WhatsApp / Video Call";

  return (
    <DialogPrimitive.Root open={open} onOpenChange={handleClose}>
      <DialogPrimitive.Portal>
        <DialogPrimitive.Overlay className="mv-overlay-anim fixed inset-0 z-50 bg-black/50" />
        <DialogPrimitive.Content className="mv-dialog-anim fixed left-1/2 top-1/2 z-50 max-h-[90vh] w-[calc(100%-1.5rem)] max-w-xl -translate-x-1/2 -translate-y-1/2 overflow-y-auto rounded-[var(--radius-lg)] border border-[var(--color-border-strong)] bg-[var(--color-paper)] p-5 sm:p-6 shadow-[var(--shadow-lg)]">
          <div className="mb-5 flex items-start justify-between gap-4 border-b border-[var(--color-border)] pb-4">
            <div>
              <p className="text-[var(--fs-micro)] font-mono-num font-semibold text-[var(--color-accent)]">
                Masvingo Estimating Desk · CAT (UTC+2)
              </p>
              <DialogPrimitive.Title className="mt-1 text-[var(--fs-h3)] font-bold text-[var(--color-ink)]">
                {title}
              </DialogPrimitive.Title>
            </div>
            <DialogPrimitive.Close
              aria-label="Close booking dialog"
              className="inline-flex min-h-[40px] min-w-[40px] items-center justify-center rounded-[var(--radius-sm)] border border-[var(--color-border)] bg-[var(--color-surface)] text-[var(--color-ink)] cursor-pointer hover:border-[var(--color-ink)]"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </DialogPrimitive.Close>
          </div>
          <DialogPrimitive.Description className="sr-only">
            Select a weekday, Central Africa Time slot, and meeting format with Multivate Construction.
          </DialogPrimitive.Description>

          {confirmedRef ? (
            <div className="rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-surface)] p-6 space-y-5">
              <div className="flex items-center gap-2 text-[var(--color-success)]">
                <CheckCircle2 className="h-5 w-5 shrink-0" aria-hidden="true" />
                <span className="text-[var(--fs-small)] font-semibold">Slot Reserved</span>
                <span className="text-[var(--color-muted)]" aria-hidden="true">
                  ·
                </span>
                <span className="font-mono-num text-[var(--fs-micro)] text-[var(--color-muted)]">
                  Ref: {confirmedRef}
                </span>
              </div>

              <div className="space-y-1">
                <p className="font-mono-num text-[var(--fs-h3)] font-bold text-[var(--color-ink)]">
                  {selectedDayObj?.dayLabel}, {selectedDayObj?.dateLabel} · {selectedTime}
                </p>
                <p className="text-[var(--fs-small)] text-[var(--color-muted)]">
                  {formatLabel} · Multivate Construction Quantity Surveying Desk
                </p>
              </div>

              <div className="flex flex-wrap gap-3 pt-1">
                <Button
                  type="button"
                  variant="primary"
                  size="md"
                  onClick={() =>
                    downloadIcsFile({
                      title,
                      dateIso: selectedDate,
                      timeSlot: selectedTime,
                      formatLabel,
                      referenceId: confirmedRef,
                    })
                  }
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  <span>Add to Calendar (.ics)</span>
                </Button>
                <Button
                  type="button"
                  variant="secondary"
                  size="md"
                  onClick={() => handleClose(false)}
                >
                  Done
                </Button>
              </div>
            </div>
          ) : (
            <form noValidate onSubmit={handleSubmit(onSubmit)} className="space-y-5">
              {/* Day picker */}
              <div className="space-y-2">
                <span className="flex items-center gap-1.5 text-[var(--fs-small)] font-semibold text-[var(--color-ink)]">
                  <Calendar className="h-4 w-4 text-[var(--color-brand)]" aria-hidden="true" />
                  <span>1. Choose a weekday</span>
                </span>
                <div className="grid grid-cols-5 gap-1.5 sm:gap-2" role="group" aria-label="Select date">
                  {weekdays.map((d) => {
                    const active = selectedDate === d.iso;
                    return (
                      <button
                        key={d.iso}
                        type="button"
                        aria-pressed={active}
                        onClick={() => setSelectedDate(d.iso)}
                        className={`min-w-0 flex flex-col items-center justify-center rounded-[var(--radius-sm)] border py-2 px-1 text-center cursor-pointer transition-colors ${
                          active
                            ? "border-[var(--color-brand)] bg-[var(--color-ink)] text-white"
                            : "border-[var(--color-border)] bg-[var(--color-surface)] text-[var(--color-ink)] hover:border-[var(--color-ink)]"
                        }`}
                      >
                        <span className="text-[11px] opacity-80 leading-tight">{d.dayLabel}</span>
                        <span className="mt-0.5 font-mono-num text-[11px] sm:text-[var(--fs-micro)] font-semibold leading-tight truncate max-w-full">
                          {d.dateLabel}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Time picker */}
              <div className="space-y-2">
                <span className="flex items-center gap-1.5 text-[var(--fs-small)] font-semibold text-[var(--color-ink)]">
                  <Clock className="h-4 w-4 text-[var(--color-brand)]" aria-hidden="true" />
                  <span>2. Choose a time (Zimbabwe CAT)</span>
                </span>
                <div className="grid grid-cols-2 gap-2 sm:grid-cols-4" role="group" aria-label="Select time">
                  {TIME_SLOTS.map((slot) => {
                    const active = selectedTime === slot;
                    return (
                      <button
                        key={slot}
                        type="button"
                        aria-pressed={active}
                        onClick={() => setSelectedTime(slot)}
                        className={`min-h-[42px] rounded-[var(--radius-sm)] border font-mono-num text-[var(--fs-micro)] font-semibold cursor-pointer transition-colors ${
                          active
                            ? "border-[var(--color-brand)] bg-[var(--color-brand)] text-white"
                            : "border-[var(--color-border)] bg-[var(--color-surface)] text-[var(--color-ink)] hover:border-[var(--color-ink)]"
                        }`}
                      >
                        {slot}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Meeting format */}
              <div className="grid grid-cols-2 gap-2" role="group" aria-label="Meeting format">
                {FORMAT_OPTIONS.map(({ id, label, Icon }) => {
                  const active = selectedFormat === id;
                  return (
                    <button
                      key={id}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setSelectedFormat(id)}
                      className={`flex min-h-[44px] items-center justify-center gap-2 rounded-[var(--radius-sm)] border px-3 text-[var(--fs-micro)] font-semibold cursor-pointer transition-colors ${
                        active
                          ? "border-[var(--color-accent)] bg-[var(--color-accent)] text-white"
                          : "border-[var(--color-border)] bg-[var(--color-surface)] text-[var(--color-ink)] hover:border-[var(--color-ink)]"
                      }`}
                    >
                      <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>{label}</span>
                    </button>
                  );
                })}
              </div>

              <div className="space-y-3.5 rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-surface)] p-4">
                <TextInput
                  id="booking-name"
                  label="Full name"
                  required
                  placeholder="e.g. Tatenda Moyo"
                  error={errors.name?.message}
                  {...register("name")}
                />
                <TextInput
                  id="booking-email"
                  type="email"
                  label="Email address"
                  required
                  placeholder="name@company.co.zw"
                  error={errors.email?.message}
                  {...register("email")}
                />
                <WhatsAppPhoneInput
                  id="booking-whatsapp"
                  label="WhatsApp number"
                  required
                  error={errors.whatsapp?.message}
                  {...register("whatsapp")}
                />
                <Controller
                  control={control}
                  name="consent"
                  render={({ field }) => (
                    <ConsentCheckbox
                      id="booking-consent"
                      checked={Boolean(field.value)}
                      onCheckedChange={(v) => field.onChange(v)}
                      error={errors.consent?.message}
                      label="Confirm my review slot and send calendar details via email and WhatsApp."
                    />
                  )}
                />
              </div>

              {submitError && (
                <div
                  role="alert"
                  className="rounded-[var(--radius-sm)] border border-[var(--color-error)] bg-[var(--color-error)]/5 p-3 text-[var(--fs-small)] text-[var(--color-error)]"
                >
                  {submitError}
                </div>
              )}

              <Button type="submit" variant="primary" size="lg" loading={isSubmitting} fullWidth>
                Confirm {selectedDayObj?.dateLabel} · {selectedTime}
              </Button>
            </form>
          )}
        </DialogPrimitive.Content>
      </DialogPrimitive.Portal>
    </DialogPrimitive.Root>
  );
}
