import React from "react";
import * as CheckboxPrimitive from "@radix-ui/react-checkbox";
import { Check } from "lucide-react";
import { Link } from "react-router-dom";

interface BaseFieldProps {
  id: string;
  label: string;
  required?: boolean;
  error?: string;
  hint?: string;
}

export const TextInput = React.forwardRef<
  HTMLInputElement,
  BaseFieldProps & React.InputHTMLAttributes<HTMLInputElement>
>(({ id, label, required, error, hint, className = "", ...props }, ref) => {
  const errorId = `${id}-error`;
  const hintId = `${id}-hint`;
  const describedBy = [hint ? hintId : "", error ? errorId : ""].filter(Boolean).join(" ") || undefined;

  return (
    <div className="space-y-1.5">
      <label htmlFor={id} className="block text-[var(--fs-small)] font-medium text-[var(--color-ink)]">
        {label}
        {required ? (
          <span className="text-[var(--color-brand)] ml-0.5" aria-hidden="true">
            *
          </span>
        ) : (
          <span className="text-[var(--color-muted)] font-normal ml-1.5">(Optional)</span>
        )}
      </label>
      <input
        ref={ref}
        id={id}
        aria-invalid={Boolean(error)}
        aria-describedby={describedBy}
        className={`w-full min-h-[44px] rounded-[var(--radius-sm)] border bg-[var(--color-surface)] px-3.5 py-2.5 text-[var(--fs-body)] text-[var(--color-ink)] placeholder:text-[var(--color-muted)]/70 transition-colors ${
          error
            ? "border-[var(--color-error)]"
            : "border-[var(--color-border)] hover:border-[var(--color-ink)]/50"
        } ${className}`}
        {...props}
      />
      {hint && !error && (
        <p id={hintId} className="text-[var(--fs-micro)] text-[var(--color-muted)]">
          {hint}
        </p>
      )}
      {error && (
        <p id={errorId} role="alert" className="text-[var(--fs-micro)] font-medium text-[var(--color-error)]">
          {error}
        </p>
      )}
    </div>
  );
});
TextInput.displayName = "TextInput";

export const WhatsAppPhoneInput = React.forwardRef<
  HTMLInputElement,
  BaseFieldProps & React.InputHTMLAttributes<HTMLInputElement>
>(({ id, label, required = true, error, hint, className = "", ...props }, ref) => {
  const errorId = `${id}-error`;
  const hintId = `${id}-hint`;
  const describedBy = [hint ? hintId : "", error ? errorId : ""].filter(Boolean).join(" ") || undefined;

  return (
    <div className="space-y-1.5">
      <label htmlFor={id} className="block text-[var(--fs-small)] font-medium text-[var(--color-ink)]">
        {label}
        {required && (
          <span className="text-[var(--color-brand)] ml-0.5" aria-hidden="true">
            *
          </span>
        )}
      </label>
      <div className="flex items-stretch">
        <select
          aria-label="Country dialing code"
          defaultValue="+263"
          className="min-h-[44px] rounded-l-[var(--radius-sm)] border border-r-0 border-[var(--color-border)] bg-[var(--color-paper)] px-3 text-[var(--fs-small)] font-mono-num font-semibold text-[var(--color-ink)] shrink-0"
        >
          <option value="+263">ZW +263</option>
        </select>
        <input
          ref={ref}
          id={id}
          type="tel"
          inputMode="numeric"
          autoComplete="tel-national"
          placeholder="772 123 456"
          aria-invalid={Boolean(error)}
          aria-describedby={describedBy}
          className={`w-full min-h-[44px] rounded-r-[var(--radius-sm)] border bg-[var(--color-surface)] px-3.5 py-2.5 text-[var(--fs-body)] font-mono-num text-[var(--color-ink)] placeholder:text-[var(--color-muted)]/70 transition-colors ${
            error
              ? "border-[var(--color-error)]"
              : "border-[var(--color-border)] hover:border-[var(--color-ink)]/50"
          } ${className}`}
          {...props}
        />
      </div>
      {hint && !error && (
        <p id={hintId} className="text-[var(--fs-micro)] text-[var(--color-muted)]">
          {hint}
        </p>
      )}
      {error && (
        <p id={errorId} role="alert" className="text-[var(--fs-micro)] font-medium text-[var(--color-error)]">
          {error}
        </p>
      )}
    </div>
  );
});
WhatsAppPhoneInput.displayName = "WhatsAppPhoneInput";

export const SelectInput = React.forwardRef<
  HTMLSelectElement,
  BaseFieldProps &
    React.SelectHTMLAttributes<HTMLSelectElement> & {
      options: Array<{ value: string; label: string }>;
      placeholderOption?: string;
    }
>(({ id, label, required, error, options, placeholderOption = "Select an option", className = "", ...props }, ref) => {
  const errorId = `${id}-error`;
  return (
    <div className="space-y-1.5">
      <label htmlFor={id} className="block text-[var(--fs-small)] font-medium text-[var(--color-ink)]">
        {label}
        {required && (
          <span className="text-[var(--color-brand)] ml-0.5" aria-hidden="true">
            *
          </span>
        )}
      </label>
      <select
        ref={ref}
        id={id}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? errorId : undefined}
        className={`w-full min-h-[44px] rounded-[var(--radius-sm)] border bg-[var(--color-surface)] px-3.5 py-2.5 text-[var(--fs-body)] text-[var(--color-ink)] transition-colors ${
          error
            ? "border-[var(--color-error)]"
            : "border-[var(--color-border)] hover:border-[var(--color-ink)]/50"
        } ${className}`}
        {...props}
      >
        <option value="">{placeholderOption}</option>
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
      {error && (
        <p id={errorId} role="alert" className="text-[var(--fs-micro)] font-medium text-[var(--color-error)]">
          {error}
        </p>
      )}
    </div>
  );
});
SelectInput.displayName = "SelectInput";

export const TextareaInput = React.forwardRef<
  HTMLTextAreaElement,
  BaseFieldProps & React.TextareaHTMLAttributes<HTMLTextAreaElement>
>(({ id, label, required, error, hint, className = "", ...props }, ref) => {
  const errorId = `${id}-error`;
  return (
    <div className="space-y-1.5">
      <label htmlFor={id} className="block text-[var(--fs-small)] font-medium text-[var(--color-ink)]">
        {label}
        {required ? (
          <span className="text-[var(--color-brand)] ml-0.5" aria-hidden="true">
            *
          </span>
        ) : (
          <span className="text-[var(--color-muted)] font-normal ml-1.5">(Optional)</span>
        )}
      </label>
      <textarea
        ref={ref}
        id={id}
        rows={3}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? errorId : undefined}
        className={`w-full rounded-[var(--radius-sm)] border bg-[var(--color-surface)] px-3.5 py-2.5 text-[var(--fs-body)] text-[var(--color-ink)] placeholder:text-[var(--color-muted)]/70 transition-colors ${
          error
            ? "border-[var(--color-error)]"
            : "border-[var(--color-border)] hover:border-[var(--color-ink)]/50"
        } ${className}`}
        {...props}
      />
      {hint && !error && <p className="text-[var(--fs-micro)] text-[var(--color-muted)]">{hint}</p>}
      {error && (
        <p id={errorId} role="alert" className="text-[var(--fs-micro)] font-medium text-[var(--color-error)]">
          {error}
        </p>
      )}
    </div>
  );
});
TextareaInput.displayName = "TextareaInput";

interface ConsentCheckboxProps {
  id: string;
  checked: boolean;
  onCheckedChange: (checked: boolean) => void;
  error?: string;
  label?: string;
}

export function ConsentCheckbox({
  id,
  checked,
  onCheckedChange,
  error,
  label = "I agree to receive this cost estimate or guide by email and WhatsApp — no unsolicited sales calls.",
}: ConsentCheckboxProps) {
  const errorId = `${id}-error`;
  return (
    <div className="space-y-1.5">
      <div className="flex items-start gap-3">
        <CheckboxPrimitive.Root
          id={id}
          checked={checked}
          onCheckedChange={(v) => onCheckedChange(v === true)}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? errorId : undefined}
          className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-[5px] border border-[var(--color-ink)]/50 bg-[var(--color-surface)] data-[state=checked]:border-[var(--color-brand)] data-[state=checked]:bg-[var(--color-brand)] text-white cursor-pointer transition-colors"
        >
          <CheckboxPrimitive.Indicator>
            <Check className="h-3.5 w-3.5 stroke-[2.5]" aria-hidden="true" />
          </CheckboxPrimitive.Indicator>
        </CheckboxPrimitive.Root>
        <label htmlFor={id} className="text-[var(--fs-micro)] leading-relaxed text-[var(--color-muted)] cursor-pointer">
          {label}{" "}
          <Link to="/privacy" className="underline text-[var(--color-ink)] hover:text-[var(--color-brand)]">
            Privacy Policy
          </Link>{" "}
          &{" "}
          <Link to="/terms" className="underline text-[var(--color-ink)] hover:text-[var(--color-brand)]">
            Terms
          </Link>
          .
        </label>
      </div>
      {error && (
        <p id={errorId} role="alert" className="text-[var(--fs-micro)] font-medium text-[var(--color-error)]">
          {error}
        </p>
      )}
    </div>
  );
}
