import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { MAGNET_RESOURCES } from "../content/resources";
import type { MagnetId } from "../types/forms";
import { Container } from "../components/layout/Container";
import { MagnetGate } from "../components/funnel/MagnetGate";
import { TrustStrip } from "../components/marketing/TrustStrip";
import { BreadcrumbJsonLd, PageMeta } from "../components/seo/JsonLd";

interface MagnetLandingPageProps {
  magnetId: MagnetId;
}

export function MagnetLandingPage({ magnetId }: MagnetLandingPageProps) {
  const magnet = MAGNET_RESOURCES[magnetId];
  const canonicalPath = `/resources/${magnet.slug}`;

  return (
    <>
      <PageMeta
        title={magnet.headline}
        description={magnet.summary.slice(0, 155)}
        canonicalPath={canonicalPath}
      />
      <BreadcrumbJsonLd
        items={[
          { name: "Home", path: "/" },
          { name: "Resources", path: "/resources" },
          { name: magnet.kicker, path: canonicalPath },
        ]}
      />

      <section className="py-10 sm:py-14">
        <Container>
          <nav aria-label="Breadcrumb" className="mb-6 text-[var(--fs-micro)] text-[var(--color-muted)]">
            <Link to="/resources" className="inline-flex items-center gap-1.5 hover:text-[var(--color-ink)]">
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>All Resources</span>
            </Link>
          </nav>

          <div className="mb-6 flex flex-wrap items-center gap-x-2 text-[var(--fs-micro)] text-[var(--color-muted)]">
            <span className="font-semibold text-[var(--color-accent)]">{magnet.kicker}</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono-num">{magnet.pageCountLabel}</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono-num">{magnet.fileSizeLabel}</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono-num">{magnet.updatedLabel}</span>
          </div>

          <MagnetGate
            magnetId={magnet.id}
            headline={magnet.headline}
            bullets={magnet.bullets}
            fields={magnet.fields}
            source={`resource-page-${magnet.id}`}
            layout="split"
          />
        </Container>
      </section>

      <TrustStrip />
    </>
  );
}
