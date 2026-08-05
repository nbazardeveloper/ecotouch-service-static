/**
 * Google Ads conversion events, fired from the existing gtag.js tag
 * loaded in app/layout.tsx (AW-18312346180). Keeps the raw gtag calls
 * in one place instead of scattering send_to labels across components.
 */

/** "Клик по номеру телефона на сайте" conversion action. */
const PHONE_CLICK_SEND_TO = "AW-18312346180/CnZkCMqbtNwcEMT0gJxE";

export function trackPhoneClick() {
  if (typeof window !== "undefined" && window.gtag) {
    window.gtag("event", "conversion", {
      send_to: PHONE_CLICK_SEND_TO,
      value: 1.0,
      currency: "USD",
    });
  }
}
