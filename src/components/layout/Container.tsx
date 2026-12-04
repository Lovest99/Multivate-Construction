import React from "react";

interface ContainerProps {
  children: React.ReactNode;
  narrow?: boolean;
  className?: string;
}

export function Container({ children, narrow = false, className = "" }: ContainerProps) {
  return (
    <div
      className={`mx-auto w-full px-4 sm:px-6 lg:px-8 ${
        narrow ? "max-w-[var(--container-narrow)]" : "max-w-[var(--container)]"
      } ${className}`}
    >
      {children}
    </div>
  );
}
