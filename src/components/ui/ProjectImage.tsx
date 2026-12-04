import { useState } from "react";
import { Building2 } from "lucide-react";

interface ProjectImageProps {
  src: string;
  alt: string;
  priority?: boolean;
  className?: string;
  aspectClass?: string;
}

export function ProjectImage({
  src,
  alt,
  priority = false,
  className = "",
  aspectClass = "aspect-[4/3]",
}: ProjectImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center gap-2 bg-[var(--color-paper)] border border-[var(--color-border)] text-[var(--color-muted)] p-6 text-center ${aspectClass} ${className}`}
      >
        <Building2 className="h-8 w-8 text-[var(--color-muted)]" aria-hidden="true" />
        <span className="text-[var(--fs-micro)] max-w-[32ch]">{alt}</span>
      </div>
    );
  }

  return (
    <div className={`overflow-hidden bg-[var(--color-paper)] ${aspectClass} ${className}`}>
      <img
        src={src}
        alt={alt}
        loading={priority ? "eager" : "lazy"}
        decoding={priority ? "sync" : "async"}
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        className="h-full w-full object-cover"
      />
    </div>
  );
}
