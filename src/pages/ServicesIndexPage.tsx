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
        </Container>
      </section>

      <TrustStrip />
    </>
  );
}
