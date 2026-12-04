import { useState } from "react";
import { Check, Copy, MessageCircle } from "lucide-react";
import { SITE_CONFIG } from "../../content/site";
import { EVENTS } from "../../lib/analytics/events";
import { track } from "../../lib/analytics/track";

export interface WhatsAppCTAProps {
  context: string;
  pagePath: string;
  label?: string;
  variant?: "inline" | "floating" | "button";
  className?: string;
  fullWidth?: boolean;
}

export function WhatsAppCTA({
  context,
  pagePath,
  label = "Message us on WhatsApp",
  variant = "button",
  className = "",
  fullWidth = false,
}: WhatsAppCTAProps) {
  const [copied, setCopied] = useState(false);

  const prefilledMessage = `Hi Multivate, I'm on ${pagePath} and interested in ${context}. Can you help?`;
  const waUrl = `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(
    prefilledMessage
  )}`;
  const smsUrl = `sms:+${SITE_CONFIG.whatsappNumber}?body=${encodeURIComponent(prefilledMessage)}`;

  const handleClick = () => {
    track(EVENTS.WHATSAPP_CLICK, {
      source: `whatsapp-${variant}`,
      context,
      pagePath,
    });
  };

  const handleCopyFallback = async () => {
    try {
      await navigator.clipboard.writeText(`+${SITE_CONFIG.whatsappNumber}`);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  if (variant === "inline") {
    return (
      <div className={`inline-flex flex-wrap items-center gap-3 ${className}`}>
        <a
          href={waUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={handleClick}
          className="inline-flex min-h-[44px] items-center gap-2 font-medium text-[var(--color-accent)] underline underline-offset-4 hover:text-[var(--color-brand)] transition-colors"
        >
          <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{label}</span>
        </a>
        <span className="text-[var(--fs-micro)] text-[var(--color-muted)]" aria-hidden="true">
          ·
        </span>
        <a
          href={smsUrl}
          className="md:hidden text-[var(--fs-micro)] text-[var(--color-muted)] underline underline-offset-4"
        >
          SMS instead
        </a>
        <button
          type="button"
          onClick={handleCopyFallback}
          className="hidden md:inline-flex items-center gap-1 text-[var(--fs-micro)] text-[var(--color-muted)] hover:text-[var(--color-ink)] cursor-pointer"
        >
          {copied ? (
            <>
              <Check className="h-3.5 w-3.5 text-[var(--color-success)]" aria-hidden="true" />
              <span>Copied +{SITE_CONFIG.whatsappNumber}</span>
            </>
          ) : (
            <>
              <Copy className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Copy number</span>
            </>
          )}
        </button>
      </div>
    );
  }

  return (
    <div className={`space-y-2 ${fullWidth ? "w-full" : "inline-block"} ${className}`}>
      <a
        href={waUrl}
        target="_blank"
        rel="noopener noreferrer"
        onClick={handleClick}
        className={`inline-flex min-h-[46px] items-center justify-center gap-2 rounded-[var(--radius-sm)] bg-[var(--color-whatsapp)] px-5 py-2.5 text-[var(--fs-small)] font-semibold text-[var(--color-ink)] whitespace-nowrap transition-[background-color,transform] duration-[var(--dur-fast)] hover:bg-[var(--color-whatsapp-hover)] active:translate-y-px ${
          fullWidth ? "w-full" : ""
        }`}
      >
        <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
        <span>{label}</span>
      </a>
      <div className="flex items-center justify-between gap-3 text-[var(--fs-micro)] text-[var(--color-muted)]">
        <a href={smsUrl} className="md:hidden underline underline-offset-2">
          No WhatsApp? Send SMS
        </a>
        <button
          type="button"
          onClick={handleCopyFallback}
          className="hidden md:inline-flex items-center gap-1 hover:text-[var(--color-ink)] cursor-pointer"
        >
          {copied ? (
            <>
              <Check className="h-3.5 w-3.5 text-[var(--color-success)]" aria-hidden="true" />
              <span role="status">Number copied (+{SITE_CONFIG.whatsappNumber})</span>
            </>
          ) : (
            <>
              <Copy className="h-3.5 w-3.5" aria-hidden="true" />
              <span>No WhatsApp on desktop? Copy +{SITE_CONFIG.whatsappNumber}</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
}
