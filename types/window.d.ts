// The global ContactModal (see app/layout.tsx) is opened from many
// unrelated components (Header, Footer, Hero, CTAs across the site).
// Rather than threading modal state/props through every one of them,
// layout.tsx exposes a single trigger function on `window`. This
// declaration types that function so call sites don't need `as any`.
export {};

declare global {
  interface Window {
    openContactModal?: () => void;
    gtag?: (...args: any[]) => void;
    dataLayer?: any[];
  }
}
