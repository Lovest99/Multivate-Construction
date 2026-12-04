import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import type { CaseStudy } from "../../types/marketing";
import { ProjectImage } from "../ui/ProjectImage";

interface CaseStudyCardProps {
  project: CaseStudy;
}

export function CaseStudyCard({ project }: CaseStudyCardProps) {
  return (
    <Link
      to={project.href}
      className="group flex flex-col overflow-hidden rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-surface)] transition-shadow duration-[var(--dur-base)] ease-[var(--ease)] hover:shadow-[var(--shadow-md)] hover:border-[var(--color-ink)]/40"
    >
      <div className="overflow-hidden">
        <ProjectImage
          src={project.image}
          alt={project.imageAlt}
          aspectClass="aspect-[4/3]"
          className="transition-transform duration-[var(--dur-base)] ease-[var(--ease)] group-hover:scale-[1.02]"
        />
      </div>
      <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
        <div className="space-y-2.5">
          {/* Clean unboxed metadata with typographic separators */}
          <div className="flex flex-wrap items-center gap-x-2 text-[var(--fs-micro)] text-[var(--color-muted)]">
            <span className="font-medium text-[var(--color-ink)]">{project.typeLabel}</span>
            <span aria-hidden="true">·</span>
            <span>{project.location}</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono-num">{project.year}</span>
          </div>

          <h3 className="text-[var(--fs-h3)] font-bold leading-snug text-[var(--color-ink)] group-hover:text-[var(--color-brand)] transition-colors">
            {project.title}
          </h3>
          <p className="text-[var(--fs-small)] text-[var(--color-muted)] leading-[var(--lh-body)]">
            {project.summary}
          </p>
        </div>

        <div className="mt-5 flex items-center justify-between border-t border-[var(--color-border)] pt-4">
          <div className="flex items-center gap-4 text-[var(--fs-micro)] font-mono-num">
            <div>
              <span className="block text-[var(--color-muted)] font-sans">Duration</span>
              <span className="font-semibold text-[var(--color-ink)]">{project.durationWeeks} wks</span>
            </div>
            <div>
              <span className="block text-[var(--color-muted)] font-sans">Budget Band</span>
              <span className="font-semibold text-[var(--color-ink)]">{project.budgetBand}</span>
            </div>
          </div>
          <ArrowRight
            className="h-4 w-4 shrink-0 text-[var(--color-brand)] transition-transform duration-[var(--dur-fast)] group-hover:translate-x-0.5"
            aria-hidden="true"
          />
        </div>
      </div>
    </Link>
  );
}
