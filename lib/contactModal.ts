/**
 * Opens the global contact/quote modal rendered once in app/layout.tsx.
 * Centralizes the `window.openContactModal` access so components don't
 * each need their own `(window as any)` cast.
 */
export function openContactModal() {
  if (typeof window !== "undefined") {
    window.openContactModal?.();
  }
}
