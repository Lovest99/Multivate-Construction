import { Link, useSearchParams } from "react-router-dom";
import { CASE_STUDIES } from "../content/projects";
import { Container } from "../components/layout/Container";
import { CaseStudyCard } from "../components/marketing/CaseStudyCard";
import { Button } from "../components/ui/Button";
import { BreadcrumbJsonLd, PageMeta } from "../components/seo/JsonLd";

const TYPE_FILTERS = [
  { value: "", label: "All Types" },
  { value: "residential", label: "Residential" },
  { value: "commercial", label: "Commercial" },
  { value: "renovations", label: "Renovations" },
  { value: "civil-works", label: "Civil Works" },
] as const;

const LOCATION_FILTERS = [
  { value: "", label: "All Locations" },
  { value: "Masvingo", label: "Masvingo" },
  { value: "Harare", label: "Harare" },
  { value: "Bulawayo", label: "Bulawayo" },
] as const;

export function ProjectsIndexPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const activeType = searchParams.get("type") || "";
  const activeLocation = searchParams.get("location") || "";

  const updateFilter = (key: "type" | "location", val: string) => {
    const next = new URLSearchParams(searchParams);
    if (val) {
      next.set(key, val);
    } else {
      next.delete(key);
    }
    setSearchParams(next, { replace: true });
  };

  const filtered = CASE_STUDIES.filter((project) => {
    const matchesType = !activeType || project.type === activeType;
    const matchesLocation = !activeLocation || project.location === activeLocation;
    return matchesType && matchesLocation;
  });

  return (
    <>
      <PageMeta
        title="Completed Construction Projects & Case Studies"
        description="Explore Multivate Construction's completed residential, commercial, renovation, and civil works projects across Masvingo, Harare, and Bulawayo with actual durations and budget bands."
        canonicalPath="/projects"
      />
      <BreadcrumbJsonLd
        items={[
          { name: "Home", path: "/" },
          { name: "Projects", path: "/projects" },
        ]}
      />

      <section aria-labelledby="projects-index-heading" className="py-10 sm:py-14">
        <Container>
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl space-y-3">
              <p className="text-[var(--fs-micro)] font-mono-num font-semibold text-[var(--color-accent)]">
                Verified Portfolio · Zimbabwe
              </p>
              <h1
                id="projects-index-heading"
                className="text-[length:var(--fs-h1)] font-bold leading-[var(--lh-tight)] text-[var(--color-ink)]"
              >
                Completed project case studies
              </h1>
              <p className="text-[var(--fs-body)] text-[var(--color-muted)]">
                Filter by discipline or city. Every record lists exact build duration in weeks,
                realized budget band, and attributable client outcome.
              </p>
            </div>
            <Button asChild variant="primary" size="lg">
              <Link to="/cost-estimator">Estimate Your Project</Link>
            </Button>
          </div>

          {/* Interactive URL-synced filter controls */}
          <div className="mt-8 flex flex-col gap-4 border-y border-[var(--color-border)] py-5 md:flex-row md:items-center md:justify-between">
            <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Filter by project type">
              {TYPE_FILTERS.map((f) => {
                const selected = activeType === f.value;
                return (
                  <button
                    key={f.label}
                    type="button"
                    aria-pressed={selected}
                    onClick={() => updateFilter("type", f.value)}
                    className={`min-h-[40px] rounded-[var(--radius-sm)] px-3.5 py-1.5 text-[var(--fs-small)] font-medium whitespace-nowrap cursor-pointer transition-colors ${
                      selected
                        ? "bg-[var(--color-ink)] text-white"
                        : "bg-[var(--color-surface)] text-[var(--color-ink)] border border-[var(--color-border)] hover:border-[var(--color-ink)]"
                    }`}
                  >
                    {f.label}
                  </button>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Filter by city">
              {LOCATION_FILTERS.map((loc) => {
                const selected = activeLocation === loc.value;
                return (
                  <button
                    key={loc.label}
                    type="button"
                    aria-pressed={selected}
                    onClick={() => updateFilter("location", loc.value)}
                    className={`min-h-[40px] rounded-[var(--radius-sm)] px-3.5 py-1.5 text-[var(--fs-small)] font-medium whitespace-nowrap cursor-pointer transition-colors ${
                      selected
                        ? "bg-[var(--color-accent)] text-white"
                        : "bg-[var(--color-surface)] text-[var(--color-ink)] border border-[var(--color-border)] hover:border-[var(--color-ink)]"
                    }`}
                  >
                    {loc.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Live filter status & quick reset */}
          <div className="mt-5 flex flex-wrap items-center justify-between gap-2 text-[var(--fs-micro)] text-[var(--color-muted)]">
            <p aria-live="polite" className="font-mono-num">
              Showing <strong className="text-[var(--color-ink)]">{filtered.length}</strong> of{" "}
              {CASE_STUDIES.length} verified case studies
              {activeType ? ` · ${activeType}` : ""}
              {activeLocation ? ` · ${activeLocation}` : ""}
            </p>
            {(activeType || activeLocation) && (
              <button
                type="button"
                onClick={() => setSearchParams({}, { replace: true })}
                className="font-semibold text-[var(--color-brand)] underline underline-offset-4 hover:text-[var(--color-brand-hover)] cursor-pointer"
              >
                Clear filters
              </button>
            )}
          </div>

          {filtered.length === 0 ? (
            <div className="mt-6 rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-surface)] p-8 text-center space-y-4">
              <p className="text-[var(--fs-body)] font-semibold text-[var(--color-ink)]">
                No published case studies match both filters yet.
              </p>
              <p className="text-[var(--fs-small)] text-[var(--color-muted)]">
                Clear the city or project type filter to inspect all {CASE_STUDIES.length} documented
                Zimbabwean builds.
              </p>
              <Button
                type="button"
                variant="secondary"
                onClick={() => setSearchParams({}, { replace: true })}
              >
                Reset Filters
              </Button>
            </div>
          ) : (
            <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {filtered.map((project) => (
                <CaseStudyCard key={project.slug} project={project} />
              ))}
            </div>
          )}
        </Container>
      </section>
    </>
  );
}
