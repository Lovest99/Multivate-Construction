import type { UtmParams } from "../../types/forms";
import type { AnalyticsEventName } from "./events";

declare global {
  interface Window {
    gtag?: (command: string, eventName: string, params?: Record<string, unknown>) => void;
    dataLayer?: Array<Record<string, unknown>>;
  }
}

const UTM_STORAGE_KEY = "mv_utm_v1";

export function captureUtmFromLocation(): UtmParams {
  if (typeof window === "undefined") return {};
  const params = new URLSearchParams(window.location.search);
  const found: UtmParams = {};
  const keys: (keyof UtmParams)[] = [
    "utm_source",
    "utm_medium",
    "utm_campaign",
    "utm_term",
    "utm_content",
  ];

  let hasAny = false;
  for (const k of keys) {
    const val = params.get(k);
    if (val) {
      found[k] = val.slice(0, 120);
      hasAny = true;
    }
  }

  if (hasAny) {
    try {
      sessionStorage.setItem(UTM_STORAGE_KEY, JSON.stringify(found));
    } catch {
      // Ignore storage failures in restricted browsers
    }
    return found;
  }

  try {
    const stored = sessionStorage.getItem(UTM_STORAGE_KEY);
    if (stored) {
      return JSON.parse(stored) as UtmParams;
    }
  } catch {
    // Ignore storage parse failures
  }

  return {};
}

export function track(
  event: AnalyticsEventName,
  props: Record<string, unknown> & { source?: string; pagePath?: string } = {}
): void {
  if (typeof window === "undefined") return;

  const utm = captureUtmFromLocation();
  const payload: Record<string, unknown> = {
    source: props.source ?? "web",
    pagePath: props.pagePath ?? window.location.pathname,
    utm,
    ...props,
    timestamp: new Date().toISOString(),
  };

  if (typeof window.gtag === "function") {
    window.gtag("event", event, payload);
  }

  if (Array.isArray(window.dataLayer)) {
    window.dataLayer.push({
      event,
      ...payload,
    });
  }
}
