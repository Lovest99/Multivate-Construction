import { useLocation } from "react-router-dom";
import { ShieldCheck, ExternalLink } from "lucide-react";
import { SITE_CONFIG, TRUST_CREDENTIALS } from "../content/site";
import { CASE_STUDIES } from "../content/projects";
import { Container } from "../components/layout/Container";
import { Estimator } from "../components/funnel/Estimator";
import { Testimonial } from "../components/marketing/Testimonial";
import { PageMeta } from "../components/seo/JsonLd";

export function CostEstimatorPage() {
  const location = useLocation();
  const hasUtm = new URLSearchParams(location.search).toString().includes("utm_");
  const praz = TRUST_CREDENTIALS[0];

  return (
    <>
      <PageMeta
        title="60-Second Construction Cost Estimator — Masvingo 2027"
        description="Calculate a realistic 2027 USD construction cost range for residential, commercial, renovation, or civil works in Masvingo, Zimbabwe. Shown immediately, no sales call."
        canonicalPath="/cost-estimator"
        noIndex={hasUtm}
      />

      {/* Paid-traffic distraction-free landing layout */}
      <section aria-labelledby="standalone-est-heading" className="py-8 sm:py-12">
        <Container narrow>
          <div className="mb-6 space-y-2 text-center">
            <p className="text-[var(--fs-micro)] font-mono-num font-semibold text-[var(--color-accent)]">
              2027 Masvingo USD Rate Bands · Updated Q1 2027
            </p>
            <h1
              id="standalone-est-heading"
              className="text-[length:var(--fs-h1)] font-bold leading-[var(--lh-tight)] text-[var(--color-ink)]"
            >
              Get your construction cost range in 60 seconds
            </h1>
            <p className="mx-auto max-w-[54ch] text-[var(--fs-body)] text-[var(--color-muted)]">
              Five quick questions. Transparent USD range shown on screen immediately — zero sales
              call required.
            </p>
          </div>

          <Estimator variant="standalone" source="standalone" />

          {/* Trust footer — PRAZ verification + testimonial + no-sales-call reassurance */}
          <div className="mt-8 space-y-6">
            <div className="flex flex-col gap-3 rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-surface)] p-5 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-start gap-3">
                <ShieldCheck
                  className="mt-0.5 h-5 w-5 shrink-0 text-[var(--color-accent)]"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-[var(--fs-small)] font-semibold text-[var(--color-ink)]">
                    PRAZ Registered ·{" "}
                    <span className="font-mono-num">{SITE_CONFIG.stats.prazNumber}</span>
                  </p>
                  <p className="text-[var(--fs-micro)] text-[var(--color-muted)]">
                    No unsolicited phone calls. Written estimate delivered immediately.
                  </p>
                </div>
              </div>
              <a
                href={praz.verifyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[var(--fs-micro)] font-semibold text-[var(--color-accent)] hover:underline whitespace-nowrap"
              >
                <span>Verify on PRAZ</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>

            <Testimonial testimonial={CASE_STUDIES[0].testimonial} />
          </div>
        </Container>
      </section>
    </>
  );
}
