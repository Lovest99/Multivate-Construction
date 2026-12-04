import { Link } from "react-router-dom";
import { SITE_CONFIG } from "../content/site";
import { Container } from "../components/layout/Container";
import { TrustStrip } from "../components/marketing/TrustStrip";
import { Button } from "../components/ui/Button";
import { ProjectImage } from "../components/ui/ProjectImage";
import { BreadcrumbJsonLd, PageMeta } from "../components/seo/JsonLd";

export function AboutPage() {
  return (
    <>
      <PageMeta
        title="About Multivate Construction — Masvingo, Zimbabwe"
        description="Founded in Masvingo, Multivate Construction delivers PRAZ-registered residential, commercial, renovation, and civil works with fixed BOQs and weekly site transparency."
        canonicalPath="/about"
      />
      <BreadcrumbJsonLd
        items={[
          { name: "Home", path: "/" },
          { name: "About", path: "/about" },
        ]}
      />

      <section aria-labelledby="about-heading" className="py-10 sm:py-14">
        <Container>
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-6 space-y-5">
              <p className="text-[var(--fs-micro)] font-mono-num font-semibold text-[var(--color-accent)]">
                Masvingo Headquartered · Operating Across Zimbabwe
              </p>
              <h1
                id="about-heading"
                className="text-[length:var(--fs-h1)] font-bold leading-[var(--lh-tight)] text-[var(--color-ink)]"
              >
                Built to end opaque quotes and stalled sites in Masvingo
              </h1>
              <p className="text-[var(--fs-body)] text-[var(--color-muted)]">
                {SITE_CONFIG.legalName} operates from {SITE_CONFIG.addressLine1} in Masvingo. We
                employ salaried site foremen, quantity surveyors, bricklayers, and civil plant
                operators rather than ad-hoc labour brokers — giving homeowners, diaspora investors,
                and institutional procurement officers one accountable contract partner.
              </p>
              <p className="text-[var(--fs-body)] text-[var(--color-muted)]">
                Whether building a 4-bedroom residence in Rhodene, a two-storey retail block in the
                CBD, or a reinforced concrete box culvert along the Chivi corridor, every project
                runs on the same discipline: priced BOQs before breaking ground, laboratory testing
                of concrete and layerworks, and verifiable Friday site reporting.
              </p>

              <dl className="grid grid-cols-3 gap-4 border-y border-[var(--color-border)] py-5">
                <div>
                  <dt className="text-[var(--fs-micro)] text-[var(--color-muted)]">Operating</dt>
                  <dd className="mt-1 font-mono-num text-[var(--fs-h2)] font-bold text-[var(--color-ink)]">
                    {SITE_CONFIG.stats.yearsOperating} yrs
                  </dd>
                </div>
                <div>
                  <dt className="text-[var(--fs-micro)] text-[var(--color-muted)]">Completed</dt>
                  <dd className="mt-1 font-mono-num text-[var(--fs-h2)] font-bold text-[var(--color-brand)]">
                    {SITE_CONFIG.stats.completedProjects}
                  </dd>
                </div>
                <div>
                  <dt className="text-[var(--fs-micro)] text-[var(--color-muted)]">Avg. Cycle</dt>
                  <dd className="mt-1 font-mono-num text-[var(--fs-h2)] font-bold text-[var(--color-ink)]">
                    {SITE_CONFIG.stats.averageWeeks} wks
                  </dd>
                </div>
              </dl>

              <div className="flex flex-wrap gap-3 pt-1">
                <Button asChild variant="primary" size="lg">
                  <Link to="/cost-estimator">Get 60-Second Cost Range</Link>
                </Button>
                <Button asChild variant="secondary" size="lg">
                  <Link to="/credentials">Verify PRAZ & CIFOZ</Link>
                </Button>
              </div>
            </div>

            <div className="lg:col-span-6 space-y-6">
              <ProjectImage
                src="/src/assets/images/masvingo_civil_works_1796362689557.jpg"
                alt="Multivate Construction civil engineering site handover team inspecting a newly surfaced access road and culvert in Masvingo Province"
                priority
                className="rounded-[var(--radius-md)] border border-[var(--color-border)]"
              />
              <div className="rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-surface)] p-6 space-y-2">
                <h2 className="text-[var(--fs-h3)] font-bold text-[var(--color-ink)]">
                  Non-negotiable site standards
                </h2>
                <p className="text-[var(--fs-small)] text-[var(--color-muted)]">
                  Every structural pour is cube-tested at 7 and 28 days. Every residential build
                  passes Masvingo City Council stage sign-offs before advancing. And every client
                  holds a 12-month written structural defects liability guarantee.
                </p>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <TrustStrip />
    </>
  );
}
