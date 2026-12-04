import { Link } from "react-router-dom";
import { SERVICES } from "../content/services";
import { Container } from "../components/layout/Container";
import { ServiceCard } from "../components/marketing/ServiceCard";
import { TrustStrip } from "../components/marketing/TrustStrip";
import { Button } from "../components/ui/Button";
import { BreadcrumbJsonLd, PageMeta } from "../components/seo/JsonLd";

export function ServicesIndexPage() {
  return (
    <>
      <PageMeta
        title="Construction Services in Masvingo"
        description="Residential homes, commercial buildings, structural renovations, and civil works in Masvingo, Zimbabwe. View scopes, timelines, and 2027 USD cost bands."
        canonicalPath="/services"
      />
      <BreadcrumbJsonLd
        items={[
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
        ]}
      />

      <section aria-labelledby="services-index-heading" className="py-10 sm:py-14">
        <Container>
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl space-y-3">
              <p className="text-[var(--fs-micro)] font-mono-num font-semibold text-[var(--color-accent)]">
                PRAZ Category C · CIFOZ Building & Civil
              </p>
              <h1
                id="services-index-heading"
                className="text-[length:var(--fs-h1)] font-bold leading-[var(--lh-tight)] text-[var(--color-ink)]"
              >
                Construction services priced transparently in USD
              </h1>
              <p className="text-[var(--fs-body)] text-[var(--color-muted)]">
                Every division operates under written Bills of Quantities, Masvingo City Council or
                independent engineer stage sign-offs, and verifiable milestone billing.
              </p>
            </div>
            <Button asChild variant="primary" size="lg">
              <Link to="/cost-estimator">Get 60-Second Cost Range</Link>
            </Button>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
            {SERVICES.map((service) => (
              <ServiceCard key={service.slug} service={service} />
            ))}
          </div>

          {/* Side-by-side tabular comparison matrix */}
          <div className="mt-12 rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-surface)] overflow-hidden">
            <div className="border-b border-[var(--color-border)] px-6 py-4">
              <h2 className="text-[var(--fs-h3)] font-bold text-[var(--color-ink)]">
                2027 Masvingo Division Benchmarks at a Glance
              </h2>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-left text-[var(--fs-small)]">
                <thead>
                  <tr className="border-b border-[var(--color-border)] bg-[var(--color-paper)] text-[var(--fs-micro)] font-semibold text-[var(--color-muted)]">
                    <th className="px-6 py-3">Division</th>
                    <th className="px-6 py-3">Typical Duration</th>
                    <th className="px-6 py-3">2027 USD Band</th>
                    <th className="px-6 py-3">Contract Standard</th>
                    <th className="px-6 py-3 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--color-border)]">
                  {SERVICES.map((s) => (
                    <tr key={s.slug} className="hover:bg-[var(--color-paper)]/50 transition-colors">
                      <td className="px-6 py-4 font-semibold text-[var(--color-ink)] whitespace-nowrap">
                        <span className="font-mono-num text-[var(--color-muted)] mr-2">
                          {s.indexLabel}.
                        </span>
                        {s.name}
                      </td>
                      <td className="px-6 py-4 font-mono-num text-[var(--color-ink)] whitespace-nowrap">
                        {s.typicalDuration}
                      </td>
                      <td className="px-6 py-4 font-mono-num font-semibold text-[var(--color-brand)] whitespace-nowrap">
                        {s.typicalBudgetBand}
                      </td>
                      <td className="px-6 py-4 text-[var(--color-muted)] whitespace-nowrap">
                        {s.slug === "commercial" || s.slug === "civil-works"
                          ? "PRAZ / CIFOZ / FIDIC Short"
                          : "CIFOZ Fixed-Milestone BOQ"}
                      </td>
                      <td className="px-6 py-4 text-right whitespace-nowrap">
                        <Link
                          to={s.href}
                          className="font-semibold text-[var(--color-ink)] hover:text-[var(--color-brand)] underline underline-offset-4"
                        >
                          View scope
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </Container>
      </section>

      <TrustStrip />
    </>
  );
}
