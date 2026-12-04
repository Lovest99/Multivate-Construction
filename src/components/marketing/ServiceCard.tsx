import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import type { ServiceItem } from "../../types/marketing";

interface ServiceCardProps {
  service: ServiceItem;
}

export function ServiceCard({ service }: ServiceCardProps) {
  return (
    <Link
      to={service.href}
      className="group flex flex-col justify-between rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-surface)] p-6 transition-shadow duration-[var(--dur-base)] ease-[var(--ease)] hover:shadow-[var(--shadow-md)] hover:border-[var(--color-ink)]/40"
    >
      <div className="space-y-3">
        <div className="flex items-center justify-between text-[var(--fs-micro)] font-mono-num text-[var(--color-muted)]">
          <span>{service.indexLabel}.</span>
          <span>{service.typicalDuration}</span>
        </div>
        <h3 className="text-[var(--fs-h3)] font-bold text-[var(--color-ink)] group-hover:text-[var(--color-brand)] transition-colors">
          {service.name}
        </h3>
        <p className="text-[var(--fs-small)] text-[var(--color-muted)] leading-[var(--lh-body)]">
          {service.shortSummary}
        </p>
      </div>

      <div className="mt-6 flex items-center justify-between border-t border-[var(--color-border)] pt-4">
        <div>
          <span className="block text-[var(--fs-micro)] text-[var(--color-muted)]">
            Typical 2027 range
          </span>
          <span className="font-mono-num text-[var(--fs-small)] font-semibold text-[var(--color-ink)]">
            {service.typicalBudgetBand}
          </span>
        </div>
        <span className="inline-flex items-center gap-1 text-[var(--fs-small)] font-semibold text-[var(--color-brand)]">
          <span>Scope</span>
          <ArrowRight
            className="h-4 w-4 transition-transform duration-[var(--dur-fast)] group-hover:translate-x-0.5"
            aria-hidden="true"
          />
        </span>
      </div>
    </Link>
  );
}
