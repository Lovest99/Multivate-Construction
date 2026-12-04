import { Link } from "react-router-dom";
import { ArrowRight, MapPin, Phone, Mail, Clock } from "lucide-react";
import { SITE_CONFIG } from "../content/site";
import { SERVICES } from "../content/services";
import { CASE_STUDIES } from "../content/projects";
import { HOME_FAQS } from "../content/faqs";
import { Container } from "../components/layout/Container";
import { Estimator } from "../components/funnel/Estimator";
import { LeadForm } from "../components/funnel/LeadForm";
import { WhatsAppCTA } from "../components/funnel/WhatsAppCTA";
import { TrustStrip } from "../components/marketing/TrustStrip";
import { ServiceCard } from "../components/marketing/ServiceCard";
import { CaseStudyCard } from "../components/marketing/CaseStudyCard";
import { ProcessSteps } from "../components/marketing/ProcessSteps";
import { ResourcesTeaser } from "../components/marketing/ResourcesTeaser";
import { Testimonial } from "../components/marketing/Testimonial";
import { FaqAccordion } from "../components/ui/Accordion";
import { FAQJsonLd, PageMeta } from "../components/seo/JsonLd";

export function HomePage() {
  const featuredProjects = CASE_STUDIES.slice(0, 3);

  return (
    <>
      <PageMeta
        title="Multivate Construction | PRAZ-Registered Builders in Masvingo, Zimbabwe"
        description="PRAZ-registered construction in Masvingo — transparent residential, commercial, renovation, and civil works cost ranges in 60 seconds, no sales call."
        canonicalPath="/"
      />
      <FAQJsonLd faqs={HOME_FAQS} />

      {/* 1. HERO + EMBEDDED ESTIMATOR ABOVE THE FOLD */}
      <section aria-labelledby="hero-heading" className="py-8 sm:py-12 lg:py-16">
        <Container>
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start lg:gap-12">
            {/* Left column: Offer + Hero Numbers */}
            <div className="lg:col-span-6 space-y-6">
              <div className="space-y-4">
                <p className="text-[var(--fs-micro)] font-mono-num font-semibold text-[var(--color-accent)]">
                  Masvingo, Zimbabwe · PRAZ Category C & CIFOZ Contractor
                </p>
                <h1
                  id="hero-heading"
                  className="text-[length:var(--fs-h1)] font-bold leading-[var(--lh-tight)] text-[var(--color-ink)]"
                >
                  PRAZ-registered construction in Masvingo — cost ranges in{" "}
                  <span className="font-mono-num text-[var(--color-brand)]">60</span> seconds, no
                  sales call.
                </h1>
                <p className="text-[var(--fs-body)] text-[var(--color-muted)] max-w-[54ch]">
                  Transparent 2027 Masvingo USD rate bands for residential homes, commercial blocks,
                  structural renovations, and civil works — backed by line-by-line Bills of
                  Quantities and council-inspected milestone stages.
                </p>
              </div>

              {/* 3 Trust Points — Numbers as Hero in Monospace */}
              <dl className="grid grid-cols-3 gap-4 border-y border-[var(--color-border)] py-5">
                <div>
                  <dt className="text-[var(--fs-micro)] text-[var(--color-muted)]">PRAZ Reg.</dt>
                  <dd className="mt-1 font-mono-num text-[var(--fs-small)] sm:text-[var(--fs-body)] font-bold text-[var(--color-ink)] break-all">
                    0418/27
                  </dd>
                </div>
                <div>
                  <dt className="text-[var(--fs-micro)] text-[var(--color-muted)]">
                    Completed Builds
                  </dt>
                  <dd className="mt-1 font-mono-num text-[var(--fs-h2)] font-bold leading-none text-[var(--color-ink)]">
                    {SITE_CONFIG.stats.completedProjects}
                  </dd>
                </div>
                <div>
                  <dt className="text-[var(--fs-micro)] text-[var(--color-muted)]">
                    Avg. Delivery
                  </dt>
                  <dd className="mt-1 font-mono-num text-[var(--fs-h2)] font-bold leading-none text-[var(--color-ink)]">
                    {SITE_CONFIG.stats.averageWeeks}w
                  </dd>
                </div>
              </dl>

              <div className="hidden lg:block pt-2">
                <Testimonial testimonial={CASE_STUDIES[0].testimonial} />
              </div>
            </div>

            {/* Right column: Embedded 60-Second Estimator */}
            <div className="lg:col-span-6">
              <Estimator variant="embedded" source="homepage" />
            </div>
          </div>
        </Container>
      </section>

      {/* 2. TRUST STRIP (VERIFIABLE PRAZ + CIFOZ LINKS) */}
      <TrustStrip />

      {/* 3. SERVICE GRID */}
      <section aria-labelledby="services-heading" className="py-12 lg:py-20">
        <Container>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl space-y-2">
              <p className="text-[var(--fs-micro)] font-mono-num font-semibold text-[var(--color-accent)]">
                Core Disciplines
              </p>
              <h2
                id="services-heading"
                className="text-[var(--fs-h2)] font-bold text-[var(--color-ink)]"
              >
                Four building & civil divisions under one Masvingo site team
              </h2>
            </div>
            <Link
              to="/services"
              className="inline-flex items-center gap-1.5 text-[var(--fs-small)] font-semibold text-[var(--color-ink)] hover:text-[var(--color-brand)] underline-offset-4 hover:underline whitespace-nowrap"
            >
              <span>Compare all services</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
            {SERVICES.map((service) => (
              <ServiceCard key={service.slug} service={service} />
            ))}
          </div>
        </Container>
      </section>

      {/* 4. CASE STUDY GRID (3 FEATURED PROJECTS) */}
      <section
        aria-labelledby="projects-heading"
        className="border-t border-[var(--color-border)] bg-[var(--color-surface)] py-12 lg:py-20"
      >
        <Container>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl space-y-2">
              <p className="text-[var(--fs-micro)] font-mono-num font-semibold text-[var(--color-accent)]">
                Completed Project Proof
              </p>
              <h2
                id="projects-heading"
                className="text-[var(--fs-h2)] font-bold text-[var(--color-ink)]"
              >
                Verified builds across Masvingo Province, Harare & Bulawayo
              </h2>
            </div>
            <Link
              to="/projects"
              className="inline-flex items-center gap-1.5 text-[var(--fs-small)] font-semibold text-[var(--color-ink)] hover:text-[var(--color-brand)] underline-offset-4 hover:underline whitespace-nowrap"
            >
              <span>View all {CASE_STUDIES.length} case studies</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            {featuredProjects.map((project) => (
              <CaseStudyCard key={project.slug} project={project} />
            ))}
          </div>
        </Container>
      </section>

      {/* 5. PROCESS STEPS */}
      <ProcessSteps />

      {/* 6. RESOURCES TEASER (BOQ TEARDOWN + PRAZ CHECKLIST) */}
      <ResourcesTeaser source="homepage" />

      {/* 7. FAQ SECTION (6 DATED QUESTIONS + FAQPAGE SCHEMA) */}
      <section
        aria-labelledby="faq-heading"
        className="border-y border-[var(--color-border)] bg-[var(--color-surface)] py-12 lg:py-20"
      >
        <Container narrow>
          <div className="space-y-2">
            <p className="text-[var(--fs-micro)] font-mono-num font-semibold text-[var(--color-accent)]">
              Direct Answers · Updated Q1 2027
            </p>
            <h2 id="faq-heading" className="text-[var(--fs-h2)] font-bold text-[var(--color-ink)]">
              Common questions on costs, council sign-offs & diaspora supervision
            </h2>
          </div>
          <FaqAccordion items={HOME_FAQS} className="mt-8" />
        </Container>
      </section>

      {/* 8. CONTACT BLOCK (INLINE LEAD FORM + WHATSAPP + ADDRESS + LAZY MAP) */}
      <section aria-labelledby="home-contact-heading" className="py-12 lg:py-20">
        <Container>
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6 space-y-6">
              <div className="space-y-2">
                <p className="text-[var(--fs-micro)] font-mono-num font-semibold text-[var(--color-accent)]">
                  Speak With Our Estimating Desk
                </p>
                <h2
                  id="home-contact-heading"
                  className="text-[var(--fs-h2)] font-bold text-[var(--color-ink)]"
                >
                  Have architectural drawings or a tender BOQ ready?
                </h2>
                <p className="text-[var(--fs-body)] text-[var(--color-muted)]">
                  Send your scope below for a written response within 1 working day, or message our
                  Masvingo contracts desk directly on WhatsApp.
                </p>
              </div>

              <div className="rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-surface)] p-5 sm:p-6">
                <LeadForm
                  formId="contact-home"
                  fields={["name", "email", "whatsapp", "projectType", "message"]}
                  requirePhone
                  submitLabel="Send Scope to Estimating Desk"
                  successRedirect="/thank-you/contact"
                  source="homepage-contact"
                />
              </div>
            </div>

            <div className="lg:col-span-6 space-y-6">
              <div className="rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-surface)] p-6 space-y-5">
                <h3 className="text-[var(--fs-h3)] font-bold text-[var(--color-ink)]">
                  Masvingo Head Office & Yard
                </h3>
                <ul className="space-y-3 text-[var(--fs-small)] text-[var(--color-muted)]">
                  <li className="flex items-start gap-3">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-brand)]" aria-hidden="true" />
                    <span>
                      {SITE_CONFIG.addressLine1}, {SITE_CONFIG.addressLine2}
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

                <div className="pt-2">
                  <WhatsAppCTA
                    context="Masvingo construction inquiry"
                    pagePath="/"
                    label="Chat on WhatsApp Now"
                    variant="button"
                    fullWidth
                  />
                </div>
              </div>

              {/* Lazy-loaded OpenStreetMap embed centered on Masvingo */}
              <div className="overflow-hidden rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-surface)]">
                <iframe
                  title="Multivate Construction Masvingo office map"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  src="https://www.openstreetmap.org/export/embed.html?bbox=30.79%2C-20.11%2C30.88%2C-20.04&layer=mapnik&marker=-20.0744%2C30.8328"
                  className="h-64 w-full border-0"
                />
              </div>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
