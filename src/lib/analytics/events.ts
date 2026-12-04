export const EVENTS = {
  ESTIMATOR_STARTED: "estimator_started",
  ESTIMATOR_STEP: "estimator_step_completed",
  ESTIMATOR_ABANDONED: "estimator_abandoned",
  ESTIMATOR_RESULT: "estimator_result_shown",
  LEAD_SUBMITTED: "lead_submitted",
  MAGNET_GATE_VIEW: "magnet_gate_view",
  MAGNET_DOWNLOAD: "magnet_download",
  WHATSAPP_CLICK: "whatsapp_click",
  CALL_CLICK: "call_click",
  CALENDAR_BOOK_CLICK: "calendar_book_click",
  CONTACT_PAGE_VIEW: "contact_page_view",
  THANK_YOU_VIEW: "thank_you_view",
} as const;

export type AnalyticsEventName = (typeof EVENTS)[keyof typeof EVENTS];
