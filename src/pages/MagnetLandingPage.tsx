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

          {/* Look Inside excerpt preview */}
          <div className="mt-12 rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-surface)] p-6 sm:p-8 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--color-border)] pb-3">
              <h2 className="text-[var(--fs-h3)] font-bold text-[var(--color-ink)]">
                Sample excerpt from inside the brief
              </h2>
              <span className="font-mono-num text-[var(--fs-micro)] text-[var(--color-muted)]">
                {magnetId === "boq-teardown" ? "Table 1 of 6 · Annotated Trades" : "Section 1 of 4 · Statutory Audit"}
              </span>
            </div>

            {magnetId === "boq-teardown" ? (
              <div className="overflow-x-auto">
                <table className="w-full border-collapse text-left text-[var(--fs-small)]">
                  <thead>
                    <tr className="border-b border-[var(--color-border)] text-[var(--fs-micro)] text-[var(--color-muted)]">
                      <th className="py-2.5 pr-4">Trade Section (240 m² Baseline)</th>
                      <th className="py-2.5 px-4">Share</th>
                      <th className="py-2.5 px-4">2027 Masvingo Band</th>
                      <th className="py-2.5 pl-4">Hidden Contractor Loophole</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[var(--color-border)]">
                    <tr>
                      <td className="py-3 pr-4 font-medium text-[var(--color-ink)]">02. Substructure & Concrete Slab</td>
                      <td className="py-3 px-4 font-mono-num">19%</td>
                      <td className="py-3 px-4 font-mono-num font-semibold text-[var(--color-brand)]">$20,500 – $26,200</td>
                      <td className="py-3 pl-4 text-[var(--color-muted)]">Shallow strip trenches without council sign-off</td>
                    </tr>
                    <tr>
                      <td className="py-3 pr-4 font-medium text-[var(--color-ink)]">03. Superstructure Brickwork</td>
                      <td className="py-3 px-4 font-mono-num">24%</td>
                      <td className="py-3 px-4 font-mono-num font-semibold text-[var(--color-brand)]">$25,900 – $33,100</td>
                      <td className="py-3 pl-4 text-[var(--color-muted)]">Under-cured bricks & omitted RC ring beams</td>
                    </tr>
                    <tr>
                      <td className="py-3 pr-4 font-medium text-[var(--color-ink)]">04. Roof Trusses & 0.5mm Chromadek</td>
                      <td className="py-3 px-4 font-mono-num">15%</td>
                      <td className="py-3 px-4 font-mono-num font-semibold text-[var(--color-brand)]">$16,200 – $20,700</td>
                      <td className="py-3 pl-4 text-[var(--color-muted)]">Silent downgrade to thinner 0.4mm roof sheets</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            ) : (
              <ul className="divide-y divide-[var(--color-border)] text-[var(--fs-small)] text-[var(--color-muted)]">
                <li className="py-3 flex flex-wrap justify-between gap-2">
                  <span className="font-medium text-[var(--color-ink)]">
                    1. Active 2027 PRAZ Category Verification
                  </span>
                  <span className="font-mono-num text-[var(--fs-micro)] text-[var(--color-accent)]">
                    Cross-check directly on portal.praz.org.zw
                  </span>
                </li>
                <li className="py-3 flex flex-wrap justify-between gap-2">
                  <span className="font-medium text-[var(--color-ink)]">
                    2. ZIMRA ITF263 Expiry Coverage Check
                  </span>
                  <span className="font-mono-num text-[var(--fs-micro)] text-[var(--color-accent)]">
                    Must span contract award + 1st valuation
                  </span>
                </li>
                <li className="py-3 flex flex-wrap justify-between gap-2">
                  <span className="font-medium text-[var(--color-ink)]">
                    3. Abnormally Low Bid Red-Flag Threshold
                  </span>
                  <span className="font-mono-num text-[var(--fs-micro)] text-[var(--color-brand)]">
                    Flag any BOQ &gt;20% below QS baseline
                  </span>
                </li>
              </ul>
            )}
          </div>
        </Container>
      </section>

      <TrustStrip />
    </>
  );
}
