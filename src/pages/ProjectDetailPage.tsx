import { Link, useParams } from "react-router-dom";
import { ArrowLeft, CheckCircle2 } from "lucide-react";
import { getCaseStudyBySlug } from "../content/projects";
import { getServiceBySlug } from "../content/services";
import { Container } from "../components/layout/Container";
import { ProjectImage } from "../components/ui/ProjectImage";
import { Button } from "../components/ui/Button";
import { Testimonial } from "../components/marketing/Testimonial";
import { LeadForm } from "../components/funnel/LeadForm";
import { WhatsAppCTA } from "../components/funnel/WhatsAppCTA";
import { BreadcrumbJsonLd, PageMeta, ProjectJsonLd } from "../components/seo/JsonLd";

export function ProjectDetailPage() {
  const { slug = "" } = useParams();
  const project = getCaseStudyBySlug(slug);

  if (!project) {
    return (
      <section className="py-16">
        <Container narrow>
          <h1 className="text-[var(--fs-h1)] font-bold">Project case study not found</h1>
          <p className="mt-3 text-[var(--color-muted)]">
            Browse all completed residential, commercial, renovation, and civil case studies.
          </p>
          <div className="mt-6">
            <Button asChild variant="primary">
              <Link to="/projects">Back to Projects</Link>
            </Button>
          </div>
        </Container>
      </section>
    );
  }

  const parentService = getServiceBySlug(project.type);

  return (
    <>
      <PageMeta
        title={project.title}
        description={`${project.summary.slice(0, 152)}`}
        canonicalPath={project.href}
      />
      <ProjectJsonLd project={project} />
      <BreadcrumbJsonLd
        items={[
          { name: "Home", path: "/" },
          { name: "Projects", path: "/projects" },
          { name: project.title, path: project.href },
        ]}
      />

      <article className="py-8 sm:py-12 lg:py-16">
        <Container>
          <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap items-center gap-2 text-[var(--fs-micro)] text-[var(--color-muted)]">
            <Link to="/projects" className="inline-flex items-center gap-1.5 hover:text-[var(--color-ink)]">
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>All Projects</span>
            </Link>
            <span aria-hidden="true">/</span>
            {parentService && (
              <Link to={parentService.href} className="hover:text-[var(--color-ink)]">
                {parentService.name}
              </Link>
            )}
          </nav>

          {/* Header & Key Metrics */}
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-7 space-y-5">
              <div className="flex flex-wrap items-center gap-x-2 text-[var(--fs-micro)] text-[var(--color-muted)]">
                <span className="font-semibold text-[var(--color-accent)]">{project.typeLabel}</span>
                <span aria-hidden="true">·</span>
                <span>{project.suburb}</span>
                <span aria-hidden="true">·</span>
                <span className="font-mono-num">Completed {project.year}</span>
              </div>

              <h1 className="text-[length:var(--fs-h1)] font-bold leading-[var(--lh-tight)] text-[var(--color-ink)]">
                {project.title}
              </h1>

              <p className="text-[var(--fs-body)] text-[var(--color-muted)] max-w-[62ch]">
                {project.summary}
              </p>

              {/* Key Numbers */}
              <dl className="grid grid-cols-3 gap-4 border-y border-[var(--color-border)] py-5">
                <div>
                  <dt className="text-[var(--fs-micro)] text-[var(--color-muted)]">Duration</dt>
                  <dd className="mt-1 font-mono-num text-[var(--fs-h2)] font-bold text-[var(--color-ink)]">
                    {project.durationWeeks} wks
                  </dd>
                </div>
                <div>
                  <dt className="text-[var(--fs-micro)] text-[var(--color-muted)]">Budget Band</dt>
                  <dd className="mt-1 font-mono-num text-[var(--fs-body)] sm:text-[var(--fs-h3)] font-bold text-[var(--color-brand)]">
                    {project.budgetBand}
                  </dd>
                </div>
                <div>
                  <dt className="text-[var(--fs-micro)] text-[var(--color-muted)]">Scope Size</dt>
                  <dd className="mt-1 text-[var(--fs-small)] font-semibold text-[var(--color-ink)]">
                    {project.areaOrScope}
                  </dd>
                </div>
              </dl>

              <div className="flex flex-wrap items-center gap-3">
                <Button asChild variant="primary" size="md">
                  <Link to="/cost-estimator">Estimate a Similar Build</Link>
                </Button>
                {parentService && (
                  <Button asChild variant="secondary" size="md">
                    <Link to={parentService.href}>View {parentService.name}</Link>
                  </Button>
                )}
              </div>
            </div>

            <div className="lg:col-span-5">
              <ProjectImage
                src={project.image}
                alt={project.imageAlt}
                priority
                className="rounded-[var(--radius-md)] border border-[var(--color-border)]"
              />
            </div>
          </div>

          {/* Challenge / Outcome + Scope Grid */}
          <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7 space-y-8">
              <section aria-labelledby="challenge-heading" className="space-y-2.5">
                <h2 id="challenge-heading" className="text-[var(--fs-h2)] font-bold text-[var(--color-ink)]">
                  The site & commercial challenge
                </h2>
                <p className="text-[var(--fs-body)] text-[var(--color-muted)] leading-[var(--lh-body)]">
                  {project.challenge}
                </p>
              </section>

              <section aria-labelledby="outcome-heading" className="space-y-2.5">
                <h2 id="outcome-heading" className="text-[var(--fs-h2)] font-bold text-[var(--color-ink)]">
                  Execution & verified outcome
                </h2>
                <p className="text-[var(--fs-body)] text-[var(--color-muted)] leading-[var(--lh-body)]">
                  {project.outcome}
                </p>
              </section>

              <Testimonial testimonial={project.testimonial} />
            </div>

            <div className="lg:col-span-5 space-y-6">
              <div className="rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-surface)] p-6 space-y-4">
                <h2 className="text-[var(--fs-h3)] font-bold text-[var(--color-ink)]">
                  Executed scope breakdown
                </h2>
                <ul className="space-y-2.5 text-[var(--fs-small)] text-[var(--color-muted)]">
                  {project.scopeItems.map((item, i) => (
                    <li key={i} className="flex items-start gap-2.5">
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-accent)]"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-surface)] p-6 space-y-4">
                <h2 className="text-[var(--fs-h3)] font-bold text-[var(--color-ink)]">
                  Planning a similar build?
                </h2>
                <p className="text-[var(--fs-small)] text-[var(--color-muted)]">
                  Get our Masvingo cost breakdown by email, or message our site engineer on WhatsApp.
                </p>
                <LeadForm
                  formId="project-inline"
                  fields={["email"]}
                  submitLabel="Send Me Similar Project Rates"
                  successRedirect="/thank-you/project-inline"
                  source={`project-${project.slug}`}
                />
                <div className="pt-2 border-t border-[var(--color-border)]">
                  <WhatsAppCTA
                    context={`project: ${project.slug}`}
                    pagePath={project.href}
                    label="Ask About This Build on WhatsApp"
                    variant="button"
                    fullWidth
                  />
                </div>
              </div>
            </div>
          </div>
        </Container>
      </article>
    </>
  );
}
