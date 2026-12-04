import { Link } from "react-router-dom";
import { ExternalLink, ShieldCheck } from "lucide-react";
import { SITE_CONFIG, TRUST_CREDENTIALS } from "../content/site";
import { Container } from "../components/layout/Container";
import { Button } from "../components/ui/Button";
import { BreadcrumbJsonLd, PageMeta } from "../components/seo/JsonLd";

export function CredentialsPage() {
  return (
    <>
      <PageMeta
        title="PRAZ, CIFOZ & Statutory Credentials"
        description="Verify Multivate Construction's active 2027 PRAZ Category C registration, CIFOZ membership, ZIMRA ITF263 tax clearance, and NSSA safety compliance."
        canonicalPath="/credentials"
      />
      <BreadcrumbJsonLd
        items={[
          { name: "Home", path: "/" },
          { name: "Credentials", path: "/credentials" },
        ]}
      />

      <section aria-labelledby="credentials-heading" className="py-10 sm:py-14">
        <Container>
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl space-y-3">
              <p className="text-[var(--fs-micro)] font-mono-num font-semibold text-[var(--color-accent)]">
                Statutory Compliance · Independent Verification
              </p>
              <h1
                id="credentials-heading"
                className="text-[length:var(--fs-h1)] font-bold leading-[var(--lh-tight)] text-[var(--color-ink)]"
              >
                Verify our registration numbers directly on Zimbabwean registries
              </h1>
              <p className="text-[var(--fs-body)] text-[var(--color-muted)]">
                Every institutional tender, corporate capex approval, and residential contract starts
                with verifiable legal standing. Click any authority link below to confirm our status.
              </p>
            </div>
            <Button asChild variant="primary" size="lg">
              <Link to="/resources/praz-tender-checklist">Download PRAZ Checklist</Link>
            </Button>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
            {TRUST_CREDENTIALS.map((cred) => (
              <article
                key={cred.id}
                className="flex flex-col justify-between rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-surface)] p-6 space-y-5"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2 text-[var(--fs-micro)]">
                    <span className="inline-flex items-center gap-1.5 font-semibold text-[var(--color-accent)]">
                      <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                      <span>{cred.statusLabel}</span>
                    </span>
                    <span className="text-[var(--color-muted)]">{cred.category}</span>
                  </div>

                  <h2 className="text-[var(--fs-h3)] font-bold text-[var(--color-ink)]">
                    {cred.authority}
                  </h2>

                  <p className="font-mono-num text-[var(--fs-h2)] font-bold text-[var(--color-brand)]">
                    {cred.registrationNumber}
                  </p>

                  <p className="text-[var(--fs-small)] text-[var(--color-muted)]">
                    {cred.description}
                  </p>
                </div>

                <div className="border-t border-[var(--color-border)] pt-4">
                  <a
                    href={cred.verifyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-[var(--fs-small)] font-semibold text-[var(--color-ink)] hover:text-[var(--color-brand)] underline-offset-4 hover:underline"
                  >
                    <span>{cred.verifyLabel}</span>
                    <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-10 rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-surface)] p-6 sm:p-8 flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
            <div className="space-y-1.5">
              <h2 className="text-[var(--fs-h3)] font-bold text-[var(--color-ink)]">
                Need our full tender pre-qualification dossier?
              </h2>
              <p className="text-[var(--fs-small)] text-[var(--color-muted)]">
                Includes CR6/CR14 extracts, certified PRAZ & ZIMRA copies, plant list, and 3
                reference letters. Email{" "}
                <a
                  href={`mailto:${SITE_CONFIG.contactEmail}`}
                  className="font-mono-num font-semibold text-[var(--color-ink)] underline"
                >
                  {SITE_CONFIG.contactEmail}
                </a>{" "}
                or request it via our contact desk.
              </p>
            </div>
            <Button asChild variant="secondary" size="md">
              <Link to="/contact">Request Tender Pack</Link>
            </Button>
          </div>
        </Container>
      </section>
    </>
  );
}
