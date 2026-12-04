import React from "react";
import { Slot } from "@radix-ui/react-slot";
import { Loader2 } from "lucide-react";

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "ghost" | "whatsapp";
  size?: "sm" | "md" | "lg";
  asChild?: boolean;
  loading?: boolean;
  fullWidth?: boolean;
  children: React.ReactNode;
}

const VARIANT_CLASSES: Record<NonNullable<ButtonProps["variant"]>, string> = {
  primary:
    "bg-[var(--color-brand)] text-white shadow-[var(--shadow-md)] hover:bg-[var(--color-brand-hover)] active:translate-y-px border border-transparent",
  secondary:
    "bg-[var(--color-surface)] text-[var(--color-ink)] border border-[var(--color-border)] hover:border-[var(--color-ink)] active:translate-y-px",
  ghost:
    "bg-transparent text-[var(--color-ink)] border border-transparent hover:bg-[var(--color-border)]/50",
  whatsapp:
    "bg-[var(--color-whatsapp)] text-[var(--color-ink)] border border-transparent hover:bg-[var(--color-whatsapp-hover)] active:translate-y-px font-semibold",
};

const SIZE_CLASSES: Record<NonNullable<ButtonProps["size"]>, string> = {
  sm: "min-h-[44px] px-4 py-2 text-[var(--fs-small)]",
  md: "min-h-[44px] px-5 py-2.5 text-[var(--fs-small)]",
  lg: "min-h-[48px] px-6 py-3 text-[var(--fs-body)]",
};

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      variant = "primary",
      size = "md",
      asChild = false,
      loading = false,
      fullWidth = false,
      className = "",
      disabled,
      children,
      ...rest
    },
    ref
  ) => {
    const Comp = asChild ? Slot : "button";
    const isDisabled = disabled || loading;

    const classes = [
      "inline-flex items-center justify-center gap-2 rounded-[var(--radius-sm)] font-medium whitespace-nowrap shrink-0 cursor-pointer select-none",
      "transition-[background-color,border-color,color,transform,box-shadow] duration-[var(--dur-fast)] ease-[var(--ease)]",
      "disabled:opacity-40 disabled:cursor-not-allowed disabled:active:translate-y-0",
      VARIANT_CLASSES[variant],
      SIZE_CLASSES[size],
      fullWidth ? "w-full" : "",
      className,
    ]
      .filter(Boolean)
      .join(" ");

    if (asChild) {
      return (
        <Comp
          ref={ref}
          className={classes}
          aria-busy={loading || undefined}
          {...rest}
        >
          {children}
        </Comp>
      );
    }

    return (
      <Comp
        ref={ref}
        className={classes}
        disabled={isDisabled}
        aria-busy={loading || undefined}
        {...rest}
      >
        {loading && <Loader2 className="h-4 w-4 animate-spin shrink-0" aria-hidden="true" />}
        {children}
      </Comp>
    );
  }
);

Button.displayName = "Button";
