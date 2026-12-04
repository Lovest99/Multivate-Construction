import { ExternalLink, ShieldCheck } from "lucide-react";
import { TRUST_CREDENTIALS } from "../../content/site";
import { Container } from "../layout/Container";

export function TrustStrip() {
  const primaryTwo = TRUST_CREDENTIALS.slice(0, 2);

  return (
    <section
      aria-label="Official regulatory registrations"
      className="border-y border-[var(--color-border)] bg-[var(--color-surface)] py-5"
    >
      <Container>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 md:divide-x md:divide-[var(--color-border)]">
          {primaryTwo.map((cred, idx) => (
            <a
              key={cred.id}
              href={cred.verifyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={`group flex items-start justify-between gap-4 rounded-[var(--radius-sm)] py-1 transition-colors ${
                idx === 1 ? "md:pl-8" : "md:pr-8"
              }`}
            >
              <div className="flex items-start gap-3">
                <ShieldCheck
                  className="mt-0.5 h-5 w-5 shrink-0 text-[var(--color-accent)]"
                  aria-hidden="true"
                />
                <div>
                  <div className="flex flex-wrap items-center gap-x-2 text-[var(--fs-small)] font-semibold text-[var(--color-ink)] group-hover:text-[var(--color-brand)] transition-colors">
                    <span>{cred.authority}</span>
                  </div>
                  <div className="mt-0.5 flex flex-wrap items-center gap-x-2 text-[var(--fs-micro)] text-[var(--color-muted)]">
                    <span className="font-mono-num font-semibold text-[var(--color-ink)]">
                      {cred.registrationNumber}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{cred.category}</span>
                  </div>
                </div>
              </div>
              <span className="inline-flex items-center gap-1 text-[var(--fs-micro)] font-medium text-[var(--color-accent)] whitespace-nowrap shrink-0 group-hover:underline underline-offset-4">
                <span>Verify</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
            </a>
          ))}
        </div>
      </Container>
    </section>
  );
}
