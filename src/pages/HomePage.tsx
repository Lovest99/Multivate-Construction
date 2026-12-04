import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Calendar, Clock, Mail, MapPin, Phone } from "lucide-react";
import { SITE_CONFIG } from "../content/site";
import { SERVICES } from "../content/services";
import { CASE_STUDIES } from "../content/projects";
import { HOME_FAQS } from "../content/faqs";
import { Container } from "../components/layout/Container";
import { Estimator } from "../components/funnel/Estimator";
import { LeadForm } from "../components/funnel/LeadForm";
import { WhatsAppCTA } from "../components/funnel/WhatsAppCTA";
import { BookingDialog } from "../components/funnel/BookingDialog";
import { TrustStrip } from "../components/marketing/TrustStrip";
import { ServiceCard } from "../components/marketing/ServiceCard";
import { CostBenchmarkStrip } from "../components/marketing/CostBenchmarkStrip";
import { CaseStudyCard } from "../components/marketing/CaseStudyCard";
import { ProcessSteps } from "../components/marketing/ProcessSteps";
import { ResourcesTeaser } from "../components/marketing/ResourcesTeaser";
import { FaqAccordion } from "../components/ui/Accordion";
import { Button } from "../components/ui/Button";
import { ProjectImage } from "../components/ui/ProjectImage";
import { Reveal } from "../components/ui/Reveal";
import { FAQJsonLd, PageMeta } from "../components/seo/JsonLd";

export function HomePage() {
  const leadProject = CASE_STUDIES[0];
  const supportingProjects = CASE_STUDIES.slice(1, 3);
  const heroProof = CASE_STUDIES[0];
  const [bookingOpen, setBookingOpen] = useState(false);

  return (
    <>
      <PageMeta
        title="Multivate Construction | PRAZ-Registered Builders in Masvingo, Zimbabwe"
        description="PRAZ-registered construction in Masvingo — transparent residential, commercial, renovation, and civil works cost ranges in 60 seconds, no sales call."
        canonicalPath="/"
      />
      <FAQJsonLd faqs={HOME_FAQS} />

      {/* 1. HERO + EMBEDDED ESTIMATOR ABOVE THE FOLD */}
      <section
        aria-labelledby="hero-heading"
        className="arch-grid-subtle py-7 sm:py-12 lg:py-16"
      >
        <Container>
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start lg:gap-12">
            {/* Left column: Offer + Aligned Monospace KPIs + Documentary Proof Strip */}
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

              {/* 3 Trust Points — Strictly Baseline-Aligned Hero Monospace Metrics */}
              <dl className="grid grid-cols-3 divide-x divide-[var(--color-border)] rounded-[var(--radius-md)] border border-[var(--color-border-strong)]/70 bg-[var(--color-surface)]/90 px-4 sm:px-5 py-4 sm:py-5 shadow-[var(--shadow-sm)]">
                <div className="pr-3 sm:pr-5">
                  <dt className="text-[var(--fs-micro)] text-[var(--color-muted)]">
                    PRAZ 0418/27
                  </dt>
                  <dd className="mt-1.5 font-mono-num text-[var(--fs-h3)] sm:text-[var(--fs-h2)] font-bold leading-none text-[var(--color-ink)]">
                    Cat. C
                  </dd>
                </div>
                <div className="px-3 sm:px-5">
                  <dt className="text-[var(--fs-micro)] text-[var(--color-muted)]">
                    Completed Builds
                  </dt>
                  <dd className="mt-1.5 font-mono-num text-[var(--fs-h3)] sm:text-[var(--fs-h2)] font-bold leading-none text-[var(--color-ink)]">
                    {SITE_CONFIG.stats.completedProjects}
                  </dd>
                </div>
                <div className="pl-3 sm:pl-5">
                  <dt className="text-[var(--fs-micro)] text-[var(--color-muted)]">
                    Avg. Delivery
                  </dt>
                  <dd className="mt-1.5 font-mono-num text-[var(--fs-h3)] sm:text-[var(--fs-h2)] font-bold leading-none text-[var(--color-ink)]">
                    {SITE_CONFIG.stats.averageWeeks}w
                  </dd>
                </div>
              </dl>

              {/* Documentary Visual Proof Strip (visible on desktop above fold) */}
              <Link
                to={heroProof.href}
                className="group hidden lg:grid grid-cols-12 overflow-hidden rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-surface)] transition-shadow duration-[var(--dur-base)] hover:shadow-[var(--shadow-md)] hover:border-[var(--color-ink)]/40"
              >
                <div className="col-span-5 overflow-hidden">
                  <ProjectImage
                    src={heroProof.image}
                    alt={heroProof.imageAlt}
                    priority
                    aspectClass="h-full min-h-[156px]"
                    className="transition-transform duration-[var(--dur-base)] ease-[var(--ease)] group-hover:scale-[1.03]"
                  />
                </div>
                <div className="col-span-7 flex flex-col justify-between p-4">
                  <div className="space-y-1.5">
                    <p className="text-[var(--fs-micro)] font-mono-num text-[var(--color-muted)]">
                      Featured Build · {heroProof.suburb} · {heroProof.durationWeeks} wks
                    </p>
                    <p className="text-[var(--fs-small)] leading-snug text-[var(--color-ink)]">
                      “Priced every brick upfront, sent 24 Friday WhatsApp walkthroughs, and handed
                      over on budget.”
                    </p>
                  </div>
                  <div className="mt-3 flex items-center justify-between text-[var(--fs-micro)]">
                    <span className="font-semibold text-[var(--color-ink)]">
                      {heroProof.testimonial.authorName} · Diaspora Owner
                    </span>
                    <span className="inline-flex items-center gap-1 font-semibold text-[var(--color-brand)]">
                      <span>Case study</span>
                      <ArrowRight
                        className="h-3.5 w-3.5 transition-transform duration-[var(--dur-fast)] group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </span>
                  </div>
                </div>
              </Link>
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
          <Reveal>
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
          </Reveal>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
            {SERVICES.map((service, idx) => (
              <Reveal key={service.slug} delay={idx * 0.04}>
                <ServiceCard service={service} />
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* 4. INSTANT MASVINGO RATE & MATERIAL EXPLORER */}
      <CostBenchmarkStrip />

      {/* 5. CASE STUDY SHOWCASE (ASYMMETRIC MARQUEE SPREAD + 2 PAIRED BUILDS) */}
      <section
        aria-labelledby="projects-heading"
        className="bg-[var(--color-surface)] py-12 lg:py-20"
      >
        <Container>
          <Reveal>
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
          </Reveal>

          {/* Lead Marquee Architectural Spread */}
          <Reveal delay={0.04}>
            <article className="group mt-8 grid grid-cols-1 overflow-hidden rounded-[var(--radius-lg)] border border-[var(--color-border-strong)] bg-[var(--color-ink)] lg:grid-cols-12 shadow-[var(--shadow-md)]">
              <Link
                to={leadProject.href}
                className="relative block overflow-hidden lg:col-span-7"
                aria-label={`Read featured case study: ${leadProject.title}`}
              >
                <ProjectImage
                  src={leadProject.image}
                  alt={leadProject.imageAlt}
                  aspectClass="aspect-[16/10] lg:h-full lg:min-h-[380px]"
                  className="transition-transform duration-[var(--dur-base)] ease-[var(--ease)] group-hover:scale-[1.03]"
                />
                <span className="pointer-events-none absolute top-4 left-4 rounded-[var(--radius-sm)] bg-[var(--color-ink)]/90 px-3 py-1.5 font-mono-num text-[11px] font-semibold tracking-[0.06em] uppercase text-[#F7F4EE]">
                  01 · Featured Masvingo Build
                </span>
              </Link>

              <div className="flex flex-col justify-between gap-6 p-6 sm:p-8 lg:col-span-5 text-[#F7F4EE]">
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center gap-x-2 text-[var(--fs-micro)] font-mono-num">
                    <span className="font-semibold text-[#F06A42]">{leadProject.typeLabel}</span>
                    <span className="text-[#B8B2A8]" aria-hidden="true">·</span>
                    <span className="text-[#B8B2A8]">{leadProject.suburb}</span>
                    <span className="text-[#B8B2A8]" aria-hidden="true">·</span>
                    <span className="text-[#B8B2A8]">{leadProject.year}</span>
                  </div>

                  <h3 className="text-[var(--fs-h2)] font-bold leading-snug text-white">
                    <Link
                      to={leadProject.href}
                      className="hover:text-[#F06A42] transition-colors"
                    >
                      {leadProject.title}
                    </Link>
                  </h3>

                  <p className="text-[var(--fs-small)] leading-relaxed text-[#B8B2A8]">
                    {leadProject.summary}
                  </p>

                  <dl className="grid grid-cols-2 gap-4 border-y border-white/15 py-4">
                    <div>
                      <dt className="text-[11px] text-[#B8B2A8]">Signed Budget Band</dt>
                      <dd className="mt-1 font-mono-num text-[var(--fs-small)] font-bold text-white">
                        {leadProject.budgetBand}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-[11px] text-[#B8B2A8]">Handover Programme</dt>
                      <dd className="mt-1 font-mono-num text-[var(--fs-small)] font-bold text-white">
                        {leadProject.durationWeeks} weeks · On budget
                      </dd>
                    </div>
                  </dl>

                  <p className="text-[var(--fs-micro)] leading-relaxed text-[#F7F4EE]/90 italic">
                    “{leadProject.testimonial.quote}”
                  </p>
                </div>

                <div className="flex items-center justify-between gap-4 pt-1">
                  <span className="text-[var(--fs-micro)] font-medium text-[#B8B2A8]">
                    {leadProject.testimonial.authorName} · {leadProject.testimonial.authorRole}
                  </span>
                  <Link
                    to={leadProject.href}
                    className="inline-flex items-center gap-1.5 text-[var(--fs-small)] font-semibold text-[#F06A42] hover:text-white transition-colors whitespace-nowrap"
                  >
                    <span>Read dossier</span>
                    <ArrowRight
                      className="h-4 w-4 transition-transform duration-[var(--dur-fast)] group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </Link>
                </div>
              </div>
            </article>
          </Reveal>

          {/* Supporting Paired Case Studies */}
          <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
            {supportingProjects.map((project, idx) => (
              <Reveal key={project.slug} delay={0.06 + idx * 0.05} className="h-full">
                <CaseStudyCard project={project} />
              </Reveal>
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
          <Reveal>
            <div className="space-y-2">
              <p className="text-[var(--fs-micro)] font-mono-num font-semibold text-[var(--color-accent)]">
                Direct Answers · Updated Q1 2027
              </p>
              <h2
                id="faq-heading"
                className="text-[var(--fs-h2)] font-bold text-[var(--color-ink)]"
              >
                Common questions on costs, council sign-offs & diaspora supervision
              </h2>
            </div>
            <FaqAccordion items={HOME_FAQS} className="mt-8" />
          </Reveal>
        </Container>
      </section>

      {/* 8. CONTACT BLOCK (INLINE LEAD FORM + WHATSAPP + BOOKING + ADDRESS + LAZY MAP) */}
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
                  Send your scope below for a written response within 1 working day, or schedule a
                  15-minute BOQ call with our Masvingo desk.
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
                    <MapPin
                      className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-brand)]"
                      aria-hidden="true"
                    />
                    <span>
                      {SITE_CONFIG.addressLine1}, {SITE_CONFIG.addressLine2}
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Clock
                      className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-ink)]"
                      aria-hidden="true"
                    />
                    <span>{SITE_CONFIG.hours}</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Phone
                      className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-ink)]"
                      aria-hidden="true"
                    />
                    <a
                      href={`tel:${SITE_CONFIG.phoneTel}`}
                      className="font-mono-num font-semibold text-[var(--color-ink)] hover:text-[var(--color-brand)]"
                    >
                      {SITE_CONFIG.phoneDisplay}
                    </a>
                  </li>
                  <li className="flex items-start gap-3">
                    <Mail
                      className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-ink)]"
                      aria-hidden="true"
                    />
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

      <BookingDialog
        open={bookingOpen}
        onOpenChange={setBookingOpen}
        mode="boq-review"
        contextSummary="Scheduled from Homepage Contact section"
        source="homepage-contact"
      />
    </>
  );
}
