"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

const STORAGE_KEY = "ecotouch_cookie_consent"; // "granted" | "denied"

function updateConsent(granted: boolean) {
  if (typeof window === "undefined") return;
  window.dataLayer = window.dataLayer || [];
  const state = granted ? "granted" : "denied";
  window.dataLayer.push([
    "consent",
    "update",
    {
      ad_storage: state,
      ad_user_data: state,
      ad_personalization: state,
      analytics_storage: state,
    },
  ]);
}

export default function CookieConsent() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === "granted" || saved === "denied") {
      // Re-apply the visitor's earlier choice on every page load, since
      // gtag's consent defaults to "denied" again on each fresh page.
      updateConsent(saved === "granted");
    } else {
      setVisible(true);
    }
  }, []);

  const choose = (granted: boolean) => {
    localStorage.setItem(STORAGE_KEY, granted ? "granted" : "denied");
    updateConsent(granted);
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div className="fixed inset-x-0 bottom-0 z-[9998] border-t border-white/10 bg-[#1E232E] px-4 py-4 shadow-2xl sm:px-6">
      <div className="container flex flex-col items-center gap-4 sm:flex-row sm:justify-between">
        <p className="text-sm text-white/80 text-center sm:text-left">
          We use cookies to improve your experience and measure how our ads perform. See our{" "}
          <Link href="/privacy-policy" className="underline underline-offset-2 hover:text-primary transition-colors">
            Privacy Policy
          </Link>
          .
        </p>
        <div className="flex shrink-0 gap-3">
          <button
            onClick={() => choose(false)}
            className="rounded-full border border-white/25 px-5 py-2 text-[13px] font-semibold text-white hover:border-primary hover:text-primary transition-colors"
          >
            Decline
          </button>
          <button
            onClick={() => choose(true)}
            className="rounded-full bg-primary px-5 py-2 text-[13px] font-bold text-white hover:bg-primary/90 transition-colors"
          >
            Accept
          </button>
        </div>
      </div>
    </div>
  );
}
