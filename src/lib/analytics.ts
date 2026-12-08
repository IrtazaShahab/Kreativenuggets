/**
 * Minimal, GTM-ready event helper (handoff §14.2).
 *
 * Pushes to `window.dataLayer` only. No tags are loaded until a GTM container
 * ID is supplied (NEXT_PUBLIC_GTM_ID), so in the preview these calls are inert.
 * Fire each event from exactly one place to avoid duplicates.
 */
export type AnalyticsEvent =
  | "generate_lead"
  | "book_call_click"
  | "booking_complete"
  | "whatsapp_click"
  | "phone_click"
  | "email_click"
  | "social_click"
  | "service_view"
  | "case_study_view"
  /** Link to an external website, e.g. a case-study card's "Visit website". */
  | "outbound_click";

type DataLayerWindow = Window & { dataLayer?: Record<string, unknown>[] };

export function track(event: AnalyticsEvent, params: Record<string, unknown> = {}) {
  if (typeof window === "undefined") return;
  const w = window as DataLayerWindow;
  w.dataLayer = w.dataLayer ?? [];
  w.dataLayer.push({ event, page_path: window.location.pathname, ...params });
}
