import type { TestimonialData } from "../../types/marketing";

interface TestimonialProps {
  testimonial: TestimonialData;
  className?: string;
}

export function Testimonial({ testimonial, className = "" }: TestimonialProps) {
  return (
    <figure
      className={`rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-surface)] p-6 space-y-4 ${className}`}
    >
      <blockquote className="text-[var(--fs-body)] leading-[var(--lh-body)] text-[var(--color-ink)]">
        “{testimonial.quote}”
      </blockquote>
      <figcaption className="border-t border-[var(--color-border)] pt-4">
        <div className="text-[var(--fs-small)] font-semibold text-[var(--color-ink)]">
          {testimonial.authorName}
        </div>
        <div className="text-[var(--fs-micro)] text-[var(--color-muted)]">
          {testimonial.authorRole} · {testimonial.organization}
        </div>
        <div className="mt-1 text-[var(--fs-micro)] font-mono-num text-[var(--color-accent)]">
          {testimonial.projectContext}
        </div>
      </figcaption>
    </figure>
  );
}
