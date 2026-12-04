import { useEffect, useState } from "react";
import { Link, useLocation, useParams, useSearchParams } from "react-router-dom";
import { Calendar, CheckCircle2, Download } from "lucide-react";
import { MAGNET_RESOURCES } from "../content/resources";
import { EVENTS } from "../lib/analytics/events";
import { track } from "../lib/analytics/track";
import { Container } from "../components/layout/Container";
import { Button } from "../components/ui/Button";
import { WhatsAppCTA } from "../components/funnel/WhatsAppCTA";
import { BookingDialog } from "../components/funnel/BookingDialog";
import { PageMeta } from "../components/seo/JsonLd";

interface StoredDownload {
  leadId: string;
  signedDownloadUrl: string;
  expiresAtIso: string;
}

export function ThankYouPage() {
  const { magnet = "contact" } = useParams();
  const [searchParams] = useSearchParams();
  const location = useLocation();
  const leadId = searchParams.get("lead") || "";

  const [signedDownload, setSignedDownload] = useState<StoredDownload | null>(null);
  const [bookingOpen, setBookingOpen] = useState(false);

  useEffect(() => {
    track(EVENTS.THANK_YOU_VIEW, {
      magnet,
      leadId: leadId || undefined,
      source: "thank-you",
      pagePath: location.pathname,
    });

    if (magnet === "boq-teardown" || magnet === "praz-checklist") {
      try {
        const raw = sessionStorage.getItem(`mv_magnet_dl_${magnet}`);
        if (raw) {
          setSignedDownload(JSON.parse(raw) as StoredDownload);
        }
      } catch {
        setSignedDownload(null);
      }
    }
  }, [leadId, location.pathname, magnet]);

  const isBoq = magnet === "boq-teardown";
  const isPraz = magnet === "praz-checklist";
  const isEstimator = magnet === "estimator";

  const heading = isBoq
    ? "Your 2027 Masvingo BOQ Teardown is ready"
    : isPraz
      ? "Your 2027 PRAZ & CIFOZ Tender Checklist is ready"
      : isEstimator
        ? "Your estimate has been logged with our quantity surveyor"
        : "Your request has been received by our Masvingo desk";

  const nextStepCopy = isBoq
    ? MAGNET_RESOURCES["boq-teardown"].nextStepBody
    : isPraz
      ? MAGNET_RESOURCES["praz-checklist"].nextStepBody
      : isEstimator
        ? "Book a 15-minute BOQ review call with our quantity surveyor or message us on WhatsApp with your stand drawings to lock in a fixed-price contract."
        : "A Multivate Construction estimator will reply in writing within 1 working day. If your timeline is urgent, message our Masvingo desk directly on WhatsApp below.";

  return (
    <>
      <PageMeta
        title="Confirmation — Next Steps"
        description="Thank you for contacting Multivate Construction in Masvingo, Zimbabwe."
        canonicalPath={location.pathname}
        noIndex
      />

      <section aria-labelledby="thank-you-heading" className="py-12 sm:py-16">
        <Container narrow>
          <div className="rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-surface)] p-6 sm:p-10 space-y-6">
            <div className="flex items-center gap-2.5 text-[var(--color-success)]">
              <CheckCircle2 className="h-6 w-6 shrink-0" aria-hidden="true" />
              <span className="text-[var(--fs-small)] font-semibold">Confirmed</span>
              {leadId && (
                <>
                  <span className="text-[var(--color-muted)]" aria-hidden="true">
                    ·
                  </span>
                  <span className="font-mono-num text-[var(--fs-micro)] text-[var(--color-muted)]">
                    Ref: {leadId}
                  </span>
                </>
              )}
            </div>

            <div className="space-y-3">
              <h1
                id="thank-you-heading"
                className="text-[length:var(--fs-h1)] font-bold leading-[var(--lh-tight)] text-[var(--color-ink)]"
              >
                {heading}
              </h1>
              <p className="text-[var(--fs-body)] text-[var(--color-muted)]">{nextStepCopy}</p>
            </div>

            {/* Signed 24-hour download action for gated magnets */}
            {(isBoq || isPraz) && signedDownload?.signedDownloadUrl && (
              <div className="rounded-[var(--radius-sm)] border border-[var(--color-border)] bg-[var(--color-paper)] p-5 space-y-3">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <p className="text-[var(--fs-small)] font-semibold text-[var(--color-ink)]">
                      Verified 24-Hour Signed Download
                    </p>
                    <p className="font-mono-num text-[var(--fs-micro)] text-[var(--color-muted)]">
                      Expires{" "}
                      {new Date(signedDownload.expiresAtIso).toLocaleString("en-GB", {
                        dateStyle: "medium",
                        timeStyle: "short",
                      })}
                    </p>
                  </div>
                  <Button asChild variant="primary" size="md">
                    <a href={signedDownload.signedDownloadUrl} download>
                      <Download className="h-4 w-4" aria-hidden="true" />
                      <span>Download Brief</span>
                    </a>
                  </Button>
                </div>
              </div>
            )}

            {/* Distinct per-magnet next step CTA */}
            <div className="space-y-3 border-t border-[var(--color-border)] pt-6">
              {(isEstimator || isPraz) && (
                <Button
                  type="button"
                  variant="primary"
                  size="lg"
                  fullWidth
                  onClick={() => setBookingOpen(true)}
                >
                  <Calendar className="h-4 w-4" aria-hidden="true" />
                  <span>
                    {isPraz ? "Book a Tender Readiness Call" : "Book Your BOQ Review"}
                  </span>
                </Button>
              )}

              {isBoq && (
                <div className="rounded-[var(--radius-sm)] border border-[var(--color-border)] bg-[var(--color-paper)] p-4 text-[var(--fs-small)] text-[var(--color-ink)]">
                  <strong>Fastest next step:</strong> Reply to the confirmation email with your stand
                  size (in m²) or floor plan, or send it directly on WhatsApp below.
                </div>
              )}

              <WhatsAppCTA
                context={`follow-up on ${magnet}${leadId ? ` (Ref ${leadId})` : ""}`}
                pagePath={location.pathname}
                label={
                  isBoq
                    ? "Send Your Project Size on WhatsApp"
                    : isPraz
                      ? "Message Commercial Tenders Desk on WhatsApp"
                      : "Continue on WhatsApp"
                }
                variant="button"
                fullWidth
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[var(--color-border)] pt-4 text-[var(--fs-small)]">
              <Link to="/projects" className="font-medium text-[var(--color-ink)] hover:text-[var(--color-brand)] underline-offset-4 hover:underline">
                Browse completed Masvingo builds
              </Link>
              <Link to="/" className="text-[var(--color-muted)] hover:text-[var(--color-ink)]">
                Return to Home
              </Link>
            </div>
          </div>
        </Container>
      </section>

      <BookingDialog
        open={bookingOpen}
        onOpenChange={setBookingOpen}
        mode={isPraz ? "tender-call" : "boq-review"}
        contextSummary={`Thank-you page (${magnet})${leadId ? ` · Ref ${leadId}` : ""}`}
        source={`thank-you-${magnet}`}
      />
    </>
  );
}
