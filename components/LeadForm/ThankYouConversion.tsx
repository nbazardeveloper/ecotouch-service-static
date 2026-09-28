"use client";

import { useEffect } from "react";
import { trackFormSubmit } from "@/lib/gtagEvents";

// Set by the in-iframe copy of this page right before it navigates the top
// window, so the top-level load knows it came from a real HCP submit (and a
// direct visit / refresh of /thank-you doesn't count as a lead).
const PENDING_KEY = "hcp_lead_pending";

/** Mark the next top-level thank-you page load as a real lead submit. */
export function markLeadPending() {
  try {
    sessionStorage.setItem(PENDING_KEY, "1");
  } catch {}
}

/**
 * Fallback for when Housecall Pro's "redirect after submit" loads our thank-you
 * page INSIDE the lead-form iframe (normally HousecallProLeadForm handles the
 * hcp:redirect message and navigates the top window itself). Since that page
 * is same-origin with the parent, we break out to the top window and fire the
 * conversion there, once.
 */
export default function ThankYouConversion({ serviceName }: { serviceName?: string }) {
  useEffect(() => {
    const service = serviceName ?? "General";

    if (window.self !== window.top) {
      try {
        markLeadPending();
        window.top!.location.href = window.location.href;
        return;
      } catch {
        // Couldn't reach the top window — track from inside the frame instead.
        trackFormSubmit(service);
        return;
      }
    }

    let pending = false;
    try {
      pending = sessionStorage.getItem(PENDING_KEY) === "1";
      sessionStorage.removeItem(PENDING_KEY);
    } catch {}
    if (pending) trackFormSubmit(service);
  }, [serviceName]);

  return null;
}
