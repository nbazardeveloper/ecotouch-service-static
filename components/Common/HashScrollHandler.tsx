"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

/**
 * Fixes anchor-link navigation like "/#pricing" clicked from a different
 * page (e.g. from /services/window-cleaning). Next.js's App Router doesn't
 * reliably scroll to the hash target when it also has to change route: the
 * section on "/" hasn't mounted yet at the moment the browser tries to jump
 * to the fragment, so it silently lands at the top instead.
 *
 * This scrolls manually once the target element actually exists in the DOM
 * (retrying for a bit, since sections can mount a beat after route change),
 * offsetting by the fixed header's real height so the section isn't hidden
 * underneath it.
 */
function scrollToHash() {
  const hash = window.location.hash;
  if (!hash) return;

  const id = decodeURIComponent(hash.slice(1));
  let attempts = 0;

  const tryScroll = () => {
    const el = document.getElementById(id);
    if (el) {
      const header = document.getElementById("site-header");
      const headerHeight = header ? header.getBoundingClientRect().height : 100;
      const top = el.getBoundingClientRect().top + window.scrollY - headerHeight - 16;
      window.scrollTo({ top, behavior: "smooth" });
    } else if (attempts < 30) {
      attempts += 1;
      setTimeout(tryScroll, 100);
    }
  };

  tryScroll();
}

export default function HashScrollHandler() {
  const pathname = usePathname();

  // Route changed (e.g. /services/window-cleaning -> /#pricing) — the new
  // page just mounted, try to scroll to whatever hash is in the URL now.
  useEffect(() => {
    scrollToHash();
  }, [pathname]);

  // Already on the target page and clicking a hash link again (pathname
  // doesn't change, but the fragment does) — hashchange still fires here.
  useEffect(() => {
    window.addEventListener("hashchange", scrollToHash);
    return () => window.removeEventListener("hashchange", scrollToHash);
  }, []);

  return null;
}
