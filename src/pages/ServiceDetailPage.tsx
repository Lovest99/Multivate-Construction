import { Link, useParams } from "react-router-dom";
import { CheckCircle2, ArrowLeft } from "lucide-react";
import { getServiceBySlug } from "../content/services";
import { getCaseStudiesByService } from "../content/projects";
import { Container } from "../components/layout/Container";
import { Estimator } from "../components/funnel/Estimator";
import { LeadForm } from "../components/funnel/LeadForm";
import { WhatsAppCTA } from "../components/funnel/WhatsAppCTA";
import { CaseStudyCard } from "../components/marketing/CaseStudyCard";
import { TrustStrip } from "../components/marketing/TrustStrip";
import { FaqAccordion } from "../components/ui/Accordion";
import { ProjectImage } from "../components/ui/ProjectImage";
import { Button } from "../components/ui/Button";
import {
  BreadcrumbJsonLd,
  FAQJsonLd,
  PageMeta,
  ServiceJsonLd,
} from "../components/seo/JsonLd";

export function ServiceDetailPage() {
  const { slug = "" } = useParams();
  const service = getServiceBySlug(slug);

  if (!service) {
    return (
      <section className="py-16">
        <Container narrow>
          <h1 className="text-[var(--fs-h1)] font-bold">Service not found</h1>
          <p className="mt-3 text-[var(--color-muted)]">
            The service you requested does not exist. Explore our four active construction divisions
            below.
          </p>
          <div className="mt-6">
            <Button asChild variant="primary">
              <Link to="/services">View All Services</Link>
            </Button>
          </div>
        </Container>
      </section>
    );
  }

  const relatedProjects = getCaseStudiesByService(service.slug, 2);

  return (
    <>
      <PageMeta
        title={`${service.name} in Masvingo`}
        description={`${service.shortSummary.slice(0, 150)}`}
        canonicalPath={service.href}
      />
      <ServiceJsonLd service={service} />
      <FAQJsonLd faqs={service.faqs} />
      <BreadcrumbJsonLd
        items={[
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
          { name: service.name, path: service.href },
        ]}
      />

      {/* 1. HERO + PRESET ESTIMATOR ABOVE THE FOLD */}
      <section aria-labelledby="service-hero-heading" className="py-8 sm:py-12 lg:py-16">
        <Container>
          <nav aria-label="Breadcrumb" className="mb-6 text-[var(--fs-micro)] text-[var(--color-muted)]">
            <Link to="/services" className="inline-flex items-center gap-1.5 hover:text-[var(--color-ink)]">
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>All Services</span>
            </Link>
          </nav>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start lg:gap-12">
            <div className="lg:col-span-6 space-y-6">
              <div className="space-y-3">
                <p className="text-[var(--fs-micro)] font-mono-num font-semibold text-[var(--color-accent)]">
                  Division {service.indexLabel} · Masvingo, Zimbabwe
                </p>
                <h1
                  id="service-hero-heading"
                  className="text-[length:var(--fs-h1)] font-bold leading-[var(--lh-tight)] text-[var(--color-ink)]"
                >
                  {service.name}
                </h1>
                <p className="text-[var(--fs-body)] text-[var(--color-muted)]">
                  {service.heroSubheadline}
                </p>
              </div>

              <dl className="grid grid-cols-2 gap-4 border-y border-[var(--color-border)] py-5">
                <div>
                  <dt className="text-[var(--fs-micro)] text-[var(--color-muted)]">
                    Typical 2027 Budget Band
                  </dt>
                  <dd className="mt-1 font-mono-num text-[var(--fs-h3)] font-bold text-[var(--color-brand)]">
                    {service.typicalBudgetBand}
                  </dd>
                </div>
                <div>
                  <dt className="text-[var(--fs-micro)] text-[var(--color-muted)]">
                    Typical Build Duration
                  </dt>
                  <dd className="mt-1 font-mono-num text-[var(--fs-h3)] font-bold text-[var(--color-ink)]">
                    {service.typicalDuration}
                  </dd>
                </div>
              </dl>

              <ProjectImage
                src={service.heroImage}
                alt={service.heroImageAlt}
                priority
                className="rounded-[var(--radius-md)] border border-[var(--color-border)]"
              />
            </div>

            <div className="lg:col-span-6">
              <Estimator
                variant="embedded"
                presetService={service.slug}
                source={`services/${service.slug}`}
              />
            </div>
          </div>
        </Container>
      </section>

      <TrustStrip />

      {/* 2. SCOPE OF WORK & CONTRACT DELIVERABLES */}
      <section aria-labelledby="scope-heading" className="py-12 lg:py-20">
        <Container>
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
            <div className="rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-surface)] p-6 sm:p-8 space-y-4">
              <h2 id="scope-heading" className="text-[var(--fs-h2)] font-bold text-[var(--color-ink)]">
                Scope of work included
              </h2>
              <ul className="space-y-3 text-[var(--fs-body)] text-[var(--color-muted)]">
                {service.scopeOfWork.map((item, i) => (
                  <li key={i} className="flex items-start gap-2.5">
                    <CheckCircle2
                      className="mt-1 h-4 w-4 shrink-0 text-[var(--color-accent)]"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-surface)] p-6 sm:p-8 space-y-4">
              <h2 className="text-[var(--fs-h2)] font-bold text-[var(--color-ink)]">
                Contract & reporting deliverables
              </h2>
              <ul className="space-y-3 text-[var(--fs-body)] text-[var(--color-muted)]">
                {service.deliverables.map((item, i) => (
                  <li key={i} className="flex items-start gap-2.5">
                    <CheckCircle2
                      className="mt-1 h-4 w-4 shrink-0 text-[var(--color-brand)]"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Container>
      </section>

      {/* 3. RELEVANT CASE STUDIES (2) */}
      <section
        aria-labelledby="service-cases-heading"
        className="border-y border-[var(--color-border)] bg-[var(--color-surface)] py-12 lg:py-20"
      >
        <Container>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <h2
              id="service-cases-heading"
              className="text-[var(--fs-h2)] font-bold text-[var(--color-ink)]"
            >
              Completed {service.name.toLowerCase()} case studies
            </h2>
            <Link
              to={`/projects?type=${service.slug}`}
              className="text-[var(--fs-small)] font-semibold text-[var(--color-ink)] hover:text-[var(--color-brand)] underline-offset-4 hover:underline"
            >
              View filtered project index
            </Link>
          </div>
          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
            {relatedProjects.map((project) => (
              <CaseStudyCard key={project.slug} project={project} />
            ))}
          </div>
        </Container>
      </section>

      {/* 4. LOW-FRICTION EMAIL-ONLY INLINE LEAD FORM + WHATSAPP CTA */}
      <section aria-labelledby="service-inline-form-heading" className="py-12 lg:py-16">
        <Container>
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-start">
            <div className="lg:col-span-6 space-y-4">
              <h2
                id="service-inline-form-heading"
                className="text-[var(--fs-h2)] font-bold text-[var(--color-ink)]"
              >
                Request our {service.name.toLowerCase()} rate sheet by email
              </h2>
              <p className="text-[var(--fs-body)] text-[var(--color-muted)]">
                Enter your email alone — zero phone call gate. We send our 2027 Masvingo unit rate
                benchmarks and BOQ checklist immediately.
              </p>
              <div className="pt-2">
                <WhatsAppCTA
                  context={`service: ${service.slug}`}
                  pagePath={service.href}
                  label={`Ask About ${service.name} on WhatsApp`}
                  variant="button"
                />
              </div>
            </div>

            <div className="lg:col-span-6 rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-surface)] p-6">
              <LeadForm
                formId="service-inline"
                fields={["email"]}
                submitLabel="Email Me the 2027 Rate Sheet"
                successRedirect="/thank-you/service-inline"
                source={`service-${service.slug}`}
              />
            </div>
          </div>
        </Container>
      </section>

      {/* 5. SERVICE-SPECIFIC FAQ */}
      <section
        aria-labelledby="service-faq-heading"
        className="border-t border-[var(--color-border)] bg-[var(--color-surface)] py-12 lg:py-16"
      >
        <Container narrow>
          <h2 id="service-faq-heading" className="text-[var(--fs-h2)] font-bold text-[var(--color-ink)]">
            {service.name} — Frequently Asked Questions
          </h2>
          <FaqAccordion items={service.faqs} className="mt-6" />
        </Container>
      </section>
    </>
  );
}
