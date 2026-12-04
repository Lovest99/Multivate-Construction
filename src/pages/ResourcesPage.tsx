import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { CASE_STUDIES } from "../content/projects";
import { Container } from "../components/layout/Container";
import { ResourcesTeaser } from "../components/marketing/ResourcesTeaser";
import { CaseStudyCard } from "../components/marketing/CaseStudyCard";
import { Button } from "../components/ui/Button";
import { BreadcrumbJsonLd, PageMeta } from "../components/seo/JsonLd";

export function ResourcesPage() {
  return (
    <>
      <PageMeta
        title="Construction Cost Guides & PRAZ Tender Checklists"
        description="Free 2027 Masvingo BOQ Teardown and PRAZ/CIFOZ Tender Readiness Checklist from Multivate Construction. Audit contractor quotes before committing capital."
        canonicalPath="/resources"
      />
      <BreadcrumbJsonLd
        items={[
          { name: "Home", path: "/" },
          { name: "Resources", path: "/resources" },
        ]}
      />

      <section aria-labelledby="resources-hub-heading" className="pt-10 sm:pt-14 pb-4">
        <Container>
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl space-y-3">
              <p className="text-[var(--fs-micro)] font-mono-num font-semibold text-[var(--color-accent)]">
                Technical Briefs · Free Download
              </p>
              <h1
                id="resources-hub-heading"
                className="text-[length:var(--fs-h1)] font-bold leading-[var(--lh-tight)] text-[var(--color-ink)]"
              >
                Construction cost & procurement guides
              </h1>
              <p className="text-[var(--fs-body)] text-[var(--color-muted)]">
                Practical Zimbabwean building and tender briefs written by our Masvingo quantity
                surveyors. Browse freely — only the downloadable document requires an email and
                WhatsApp for delivery.
              </p>
            </div>
            <Button asChild variant="primary" size="lg">
              <Link to="/cost-estimator">Try the 60-Second Estimator</Link>
            </Button>
          </div>
        </Container>
      </section>

      <ResourcesTeaser source="resources-hub" />

      <section
        aria-labelledby="resources-cases-heading"
        className="border-t border-[var(--color-border)] bg-[var(--color-surface)] py-12 lg:py-16"
      >
        <Container>
          <div className="flex items-end justify-between gap-4">
            <div>
              <h2
                id="resources-cases-heading"
                className="text-[var(--fs-h2)] font-bold text-[var(--color-ink)]"
              >
                Verified project case studies
              </h2>
              <p className="mt-1 text-[var(--fs-small)] text-[var(--color-muted)]">
                Real Masvingo, Harare, and Bulawayo builds with durations and realized budgets.
              </p>
            </div>
            <Link
              to="/projects"
              className="inline-flex items-center gap-1.5 text-[var(--fs-small)] font-semibold text-[var(--color-ink)] hover:text-[var(--color-brand)] whitespace-nowrap"
            >
              <span>All {CASE_STUDIES.length} case studies</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            {CASE_STUDIES.slice(0, 3).map((project) => (
              <CaseStudyCard key={project.slug} project={project} />
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
