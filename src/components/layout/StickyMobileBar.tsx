import { useLocation, useNavigate } from "react-router-dom";
import { Calculator, MessageCircle, Phone } from "lucide-react";
import { SITE_CONFIG } from "../../content/site";
import { EVENTS } from "../../lib/analytics/events";
import { track } from "../../lib/analytics/track";

export function StickyMobileBar() {
  const location = useLocation();
  const navigate = useNavigate();

  // Hide on standalone /cost-estimator and /thank-you/* pages per §4.3
  if (
    location.pathname.startsWith("/cost-estimator") ||
    location.pathname.startsWith("/thank-you")
  ) {
    return null;
  }

  const whatsappHref = `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(
    `Hi Multivate, I'm on ${location.pathname} and would like to discuss a construction project in Masvingo. Can you help?`
  )}`;

  const handleCostRangeClick = () => {
    const el = document.getElementById("estimator");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
      return;
    }
    navigate("/cost-estimator");
  };

  return (
    <div
      role="region"
      aria-label="Quick contact actions"
      className="fixed inset-x-0 bottom-0 z-40 md:hidden border-t border-[var(--color-border)] bg-[var(--color-surface)] shadow-[var(--shadow-lg)] pb-[env(safe-area-inset-bottom)]"
    >
      <div className="grid grid-cols-3 divide-x divide-[var(--color-border)]">
        <a
          href={`tel:${SITE_CONFIG.phoneTel}`}
          onClick={() =>
            track(EVENTS.CALL_CLICK, {
              source: "sticky-mobile-bar",
              pagePath: location.pathname,
            })
          }
          className="flex min-h-[46px] items-center justify-center gap-1.5 px-2 text-[var(--fs-micro)] font-semibold text-[var(--color-ink)] whitespace-nowrap active:bg-[var(--color-paper)]"
        >
          <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>Call</span>
        </a>

        <a
          href={whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() =>
            track(EVENTS.WHATSAPP_CLICK, {
              source: "sticky-mobile-bar",
              context: "sticky-bar",
              pagePath: location.pathname,
            })
          }
          className="flex min-h-[46px] items-center justify-center gap-1.5 bg-[var(--color-whatsapp)] px-2 text-[var(--fs-micro)] font-semibold text-[var(--color-ink)] whitespace-nowrap active:bg-[var(--color-whatsapp-hover)]"
        >
          <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>WhatsApp</span>
        </a>

        <button
          type="button"
          onClick={handleCostRangeClick}
          className="flex min-h-[46px] items-center justify-center gap-1.5 bg-[var(--color-brand)] px-2 text-[var(--fs-micro)] font-semibold text-white whitespace-nowrap cursor-pointer active:bg-[var(--color-brand-hover)]"
        >
          <Calculator className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>Cost Range</span>
        </button>
      </div>
    </div>
  );
}
