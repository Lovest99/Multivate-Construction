import { useState } from "react";
import { Link } from "react-router-dom";
import * as DialogPrimitive from "@radix-ui/react-dialog";
import { ArrowRight, CheckCircle2, X } from "lucide-react";
import { MAGNET_LIST } from "../../content/resources";
import type { MagnetResource } from "../../types/marketing";
import { Container } from "../layout/Container";
import { Button } from "../ui/Button";
import { MagnetGate } from "../funnel/MagnetGate";

export function ResourcesTeaser({ source = "homepage" }: { source?: string }) {
  const [activeMagnet, setActiveMagnet] = useState<MagnetResource | null>(null);

  return (
    <section aria-labelledby="resources-teaser-heading" className="py-12 lg:py-20">
      <Container>
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl space-y-2">
            <p className="text-[var(--fs-micro)] font-mono-num font-semibold text-[var(--color-accent)]">
              Free Procurement & Cost Briefs
            </p>
            <h2
              id="resources-teaser-heading"
              className="text-[var(--fs-h2)] font-bold text-[var(--color-ink)]"
            >
              Audit any Zimbabwean construction quote before signing
            </h2>
          </div>
          <Link
            to="/resources"
            className="inline-flex items-center gap-1.5 text-[var(--fs-small)] font-semibold text-[var(--color-ink)] hover:text-[var(--color-brand)] underline-offset-4 hover:underline whitespace-nowrap"
          >
            <span>All resources</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {MAGNET_LIST.map((magnet) => (
            <article
              key={magnet.id}
              className="flex flex-col justify-between rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-surface)] p-6"
            >
              <div className="space-y-4">
                <div className="flex flex-wrap items-center gap-x-2 text-[var(--fs-micro)] text-[var(--color-muted)]">
                  <span className="font-medium text-[var(--color-accent)]">{magnet.kicker}</span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono-num">{magnet.pageCountLabel}</span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono-num">{magnet.updatedLabel}</span>
                </div>

                <h3 className="text-[var(--fs-h3)] font-bold text-[var(--color-ink)]">
                  {magnet.headline}
                </h3>

                <ul className="space-y-2 text-[var(--fs-small)] text-[var(--color-muted)]">
                  {magnet.bullets.map((b, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-accent)]"
                        aria-hidden="true"
                      />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-[var(--color-border)] pt-5">
                <Button
                  type="button"
                  variant="primary"
                  size="md"
                  onClick={() => setActiveMagnet(magnet)}
                >
                  Get Free Copy
                </Button>
                <Link
                  to={`/resources/${magnet.slug}`}
                  className="text-[var(--fs-small)] font-medium text-[var(--color-muted)] hover:text-[var(--color-ink)] underline-offset-4 hover:underline px-2 py-2"
                >
                  Read full breakdown
                </Link>
              </div>
            </article>
          ))}
        </div>
      </Container>

      {/* Radix UI accessible Dialog for inline MagnetGate */}
      <DialogPrimitive.Root
        open={Boolean(activeMagnet)}
        onOpenChange={(open) => {
          if (!open) setActiveMagnet(null);
        }}
      >
        <DialogPrimitive.Portal>
          <DialogPrimitive.Overlay className="mv-overlay-anim fixed inset-0 z-50 bg-black/50" />
          <DialogPrimitive.Content className="mv-dialog-anim fixed left-1/2 top-1/2 z-50 max-h-[90vh] w-[calc(100%-1.5rem)] max-w-2xl -translate-x-1/2 -translate-y-1/2 overflow-y-auto rounded-[var(--radius-md)] border border-[var(--color-border-strong)] bg-[var(--color-paper)] p-5 sm:p-6 shadow-[var(--shadow-lg)]">
            <div className="mb-4 flex items-center justify-between gap-4 border-b border-[var(--color-border)] pb-3">
              <DialogPrimitive.Title className="text-[var(--fs-small)] font-semibold text-[var(--color-ink)]">
                {activeMagnet?.kicker}
              </DialogPrimitive.Title>
              <DialogPrimitive.Close
                aria-label="Close download modal"
                className="inline-flex min-h-[40px] min-w-[40px] items-center justify-center rounded-[var(--radius-sm)] border border-[var(--color-border)] bg-[var(--color-surface)] text-[var(--color-ink)] cursor-pointer hover:border-[var(--color-ink)]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </DialogPrimitive.Close>
            </div>
            <DialogPrimitive.Description className="sr-only">
              Enter your email and Zimbabwe WhatsApp number to receive a 24-hour signed download link.
            </DialogPrimitive.Description>
            {activeMagnet && (
              <MagnetGate
                magnetId={activeMagnet.id}
                headline={activeMagnet.headline}
                bullets={activeMagnet.bullets}
                fields={activeMagnet.fields}
                source={source}
                layout="stacked"
                onSuccess={() => setActiveMagnet(null)}
              />
            )}
          </DialogPrimitive.Content>
        </DialogPrimitive.Portal>
      </DialogPrimitive.Root>
    </section>
  );
}
