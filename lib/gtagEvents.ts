/**
 * Google Ads conversion events, fired from the existing gtag.js tag
 * loaded in app/layout.tsx (AW-18312346180). Keeps the raw gtag calls
 * in one place instead of scattering send_to labels across components.
 */

/** "Клик по номеру телефона на сайте" conversion action. */
const PHONE_CLICK_SEND_TO = "AW-18312346180/CnZkCMqbtNwcEMT0gJxE";

export function trackPhoneClick() {
  if (typeof window === "undefined") return;

  const args = [
    "event",
    "conversion",
    { send_to: PHONE_CLICK_SEND_TO, value: 1.0, currency: "USD" },
  ];

  // Prefer gtag() if it's already attached, but fall back to pushing
  // straight onto dataLayer (which is what gtag() does internally
  // anyway). Avoids a race where a fast click fires before the
  // afterInteractive scripts in layout.tsx have finished running.
  if (typeof window.gtag === "function") {
    window.gtag(...args);
  } else {
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push(args);
  }
}
