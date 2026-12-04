import { useEffect, useState } from "react";
import { Calendar, Clock, Mail, MapPin, Phone } from "lucide-react";
import { SITE_CONFIG } from "../content/site";
import { EVENTS } from "../lib/analytics/events";
import { track } from "../lib/analytics/track";
import { Container } from "../components/layout/Container";
import { LeadForm } from "../components/funnel/LeadForm";
import { WhatsAppCTA } from "../components/funnel/WhatsAppCTA";
import { BookingDialog } from "../components/funnel/BookingDialog";
import { Button } from "../components/ui/Button";
import { BreadcrumbJsonLd, PageMeta } from "../components/seo/JsonLd";

export function ContactPage() {
  const [bookingOpen, setBookingOpen] = useState(false);

  useEffect(() => {
    track(EVENTS.CONTACT_PAGE_VIEW, {
      source: "contact-page",
      pagePath: "/contact",
    });
  }, []);

  return (
    <>
      <PageMeta
        title="Contact Multivate Construction — Masvingo Office"
        description="Request a priced BOQ review, commercial tender bid, or site inspection from Multivate Construction in Masvingo, Zimbabwe. Direct email and WhatsApp contracts desk."
        canonicalPath="/contact"
      />
      <BreadcrumbJsonLd
        items={[
          { name: "Home", path: "/" },
          { name: "Contact", path: "/contact" },
        ]}
      />

      <section aria-labelledby="contact-page-heading" className="py-10 sm:py-14">
        <Container>
          <div className="max-w-2xl space-y-3">
            <p className="text-[var(--fs-micro)] font-mono-num font-semibold text-[var(--color-accent)]">
              Masvingo Estimating & Tenders Desk
            </p>
            <h1
              id="contact-page-heading"
              className="text-[length:var(--fs-h1)] font-bold leading-[var(--lh-tight)] text-[var(--color-ink)]"
            >
              Send your scope or schedule a site walk
            </h1>
            <p className="text-[var(--fs-body)] text-[var(--color-muted)]">
              Select your project type below to reveal location, budget, and timeline options. We
              reply in writing within 1 working day.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12 items-start">
            <div className="lg:col-span-7 rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-surface)] p-6 sm:p-8">
              <LeadForm
                formId="contact"
                fields={[
                  "name",
                  "email",
                  "whatsapp",
                  "projectType",
                  "location",
                  "budgetBand",
                  "timeline",
                  "message",
                ]}
                requirePhone
                progressiveReveal
                submitLabel="Submit Project Inquiry"
                successRedirect="/thank-you/contact"
                source="contact-page"
              />
            </div>

            <aside className="lg:col-span-5 space-y-6">
              <div className="rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-surface)] p-6 space-y-5">
                <h2 className="text-[var(--fs-h3)] font-bold text-[var(--color-ink)]">
                  Direct Office Channels
                </h2>
                <ul className="space-y-3.5 text-[var(--fs-small)] text-[var(--color-muted)]">
                  <li className="flex items-start gap-3">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-brand)]" aria-hidden="true" />
                    <span>
                      {SITE_CONFIG.addressLine1}
                      <br />
                      {SITE_CONFIG.addressLine2}
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-ink)]" aria-hidden="true" />
                    <span>{SITE_CONFIG.hours}</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-ink)]" aria-hidden="true" />
                    <a
                      href={`tel:${SITE_CONFIG.phoneTel}`}
                      onClick={() =>
                        track(EVENTS.CALL_CLICK, { source: "contact-sidebar", pagePath: "/contact" })
                      }
                      className="font-mono-num font-semibold text-[var(--color-ink)] hover:text-[var(--color-brand)]"
                    >
                      {SITE_CONFIG.phoneDisplay}
                    </a>
                  </li>
                  <li className="flex items-start gap-3">
                    <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-ink)]" aria-hidden="true" />
                    <a
                      href={`mailto:${SITE_CONFIG.contactEmail}`}
                      className="font-mono-num font-semibold text-[var(--color-ink)] hover:text-[var(--color-brand)]"
                    >
                      {SITE_CONFIG.contactEmail}
                    </a>
                  </li>
                </ul>

                <div className="space-y-3 pt-2">
                  <Button
                    type="button"
                    variant="secondary"
                    size="md"
                    fullWidth
                    onClick={() => setBookingOpen(true)}
                  >
                    <Calendar className="h-4 w-4" aria-hidden="true" />
                    <span>Schedule a 15-Min BOQ Call</span>
                  </Button>
                  <WhatsAppCTA
                    context="Masvingo project inquiry from Contact page"
                    pagePath="/contact"
                    label="Message Contracts Desk on WhatsApp"
                    variant="button"
                    fullWidth
                  />
                </div>
              </div>

              <div className="overflow-hidden rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-surface)]">
                <iframe
                  title="Multivate Construction Masvingo Head Office Map"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  src="https://www.openstreetmap.org/export/embed.html?bbox=30.79%2C-20.11%2C30.88%2C-20.04&layer=mapnik&marker=-20.0744%2C30.8328"
                  className="h-60 w-full border-0"
                />
              </div>
            </aside>
          </div>
        </Container>
      </section>

      <BookingDialog
        open={bookingOpen}
        onOpenChange={setBookingOpen}
        mode="boq-review"
        contextSummary="Scheduled from Contact page"
        source="contact-page"
      />
    </>
  );
}
