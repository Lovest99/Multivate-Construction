import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import type { ServiceItem } from "../../types/marketing";
import { ProjectImage } from "../ui/ProjectImage";

interface ServiceCardProps {
  service: ServiceItem;
}

export function ServiceCard({ service }: ServiceCardProps) {
  return (
    <Link
      to={service.href}
      className="group flex h-full flex-col overflow-hidden rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-surface)] transition-[box-shadow,border-color] duration-[var(--dur-base)] ease-[var(--ease)] hover:shadow-[var(--shadow-md)] hover:border-[var(--color-ink)]/50"
    >
      <div className="relative overflow-hidden border-b border-[var(--color-border)]">
        <ProjectImage
          src={service.heroImage}
          alt={service.heroImageAlt}
          aspectClass="aspect-[16/9]"
          className="transition-transform duration-[var(--dur-base)] ease-[var(--ease)] group-hover:scale-[1.03]"
        />
      </div>

      <div className="flex flex-1 flex-col justify-between p-6">
        <div className="space-y-2.5">
          <div className="flex items-center justify-between text-[var(--fs-micro)] font-mono-num text-[var(--color-muted)]">
            <span className="font-semibold text-[var(--color-ink)]">Division {service.indexLabel}</span>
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
              2027 Masvingo USD range
            </span>
            <span className="font-mono-num text-[var(--fs-small)] font-bold text-[var(--color-ink)]">
              {service.typicalBudgetBand}
            </span>
          </div>
          <span className="inline-flex items-center gap-1 text-[var(--fs-small)] font-semibold text-[var(--color-brand)]">
            <span>Inspect scope</span>
            <ArrowRight
              className="h-4 w-4 transition-transform duration-[var(--dur-fast)] group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </span>
        </div>
      </div>
    </Link>
  );
}
