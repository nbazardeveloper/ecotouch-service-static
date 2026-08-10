/**
 * Google Ads conversion events, fired from the existing gtag.js tag
 * loaded in app/layout.tsx (AW-18312346180). Keeps the raw gtag calls
 * in one place instead of scattering send_to labels across components.
 */

/** "Клик по номеру телефона на сайте" conversion action. */
const PHONE_CLICK_SEND_TO = "AW-18312346180/CnZkCMqbtNwcEMT0gJxE";

// TODO: replace with the real conversion action ID once it's created in
// Google Ads (Goals → Conversions → New conversion action → Website →
// "Submit lead form"). Until then this is a placeholder and the
// gtag('event', 'conversion', ...) call below will silently no-op in
// Google Ads reporting — but the GA4 'generate_lead' event still fires
// and shows up in Analytics regardless, so the form is trackable even
// before the Ads conversion action exists.
const FORM_SUBMIT_SEND_TO = "AW-18312346180/REPLACE_WITH_REAL_CONVERSION_LABEL";

function pushGtag(args: unknown[]) {
  if (typeof window === "undefined") return;

  // Prefer gtag() if it's already attached, but fall back to pushing
  // straight onto dataLayer (which is what gtag() does internally
  // anyway). Avoids a race where a fast click fires before the
  // afterInteractive scripts in layout.tsx have finished running.
  if (typeof window.gtag === "function") {
    window.gtag(...(args as [string, ...unknown[]]));
  } else {
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push(args);
  }
}

export function trackPhoneClick() {
  pushGtag(["event", "conversion", { send_to: PHONE_CLICK_SEND_TO, value: 1.0, currency: "USD" }]);
}

/**
 * Fire on successful lead-form submit (not on thank-you page load) so the
 * conversion timestamp matches the actual action and doesn't depend on a
 * full page navigation completing. `value` is a rough per-lead estimate —
 * adjust once you know real close rates.
 */
export function trackFormSubmit(serviceName = "Window Cleaning") {
  // GA4 event — works immediately, no setup required in Google Ads.
  pushGtag(["event", "generate_lead", { service: serviceName }]);

  // Google Ads conversion — only counts once FORM_SUBMIT_SEND_TO above is
  // a real label from your account.
  pushGtag(["event", "conversion", { send_to: FORM_SUBMIT_SEND_TO, value: 25.0, currency: "USD" }]);
}
