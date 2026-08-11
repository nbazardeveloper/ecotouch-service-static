"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { trackPhoneClick } from "@/lib/gtagEvents";

export type StickyQuoteCTAProps = {
  /** Bold headline shown on desktop, e.g. "25% OFF your first gutter cleaning". */
  headline?: string;
};

/**
 * Floating bottom CTA bar for service landing pages. Shows once the visitor
 * has scrolled past the hero, hides again once the quote form itself scrolls
 * into view (no point stacking a CTA on top of the form it's supposed to
 * point at).
 */
export default function StickyQuoteCTA({
  headline = "25% OFF your first service",
}: StickyQuoteCTAProps) {
  const [pastHero, setPastHero] = useState(false);
  const [formVisible, setFormVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setPastHero(window.scrollY > 500);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const form = document.getElementById("quote-form");
    if (!form) return;
    const observer = new IntersectionObserver(
      ([entry]) => setFormVisible(entry.isIntersecting),
      { threshold: 0.15 }
    );
    observer.observe(form);
    return () => observer.disconnect();
  }, []);

  const show = pastHero && !formVisible;

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ y: 80, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 80, opacity: 0 }}
          transition={{ duration: 0.3, ease: "easeOut" }}
          className="fixed inset-x-0 bottom-0 z-[9997] border-t border-white/10 bg-[#1E232E]/95 backdrop-blur px-4 py-3 shadow-2xl"
        >
          <div className="container flex items-center justify-between gap-3">
            <div className="hidden sm:block">
              <p className="text-sm font-bold text-white leading-tight">{headline}</p>
              <p className="text-xs text-white/50">Free quote — we respond within 2 hours</p>
            </div>
            <div className="flex w-full items-center gap-3 sm:w-auto">
              <a
                href="tel:+12244464506"
                onClick={trackPhoneClick}
                className="flex-1 rounded-full border border-white/25 px-5 py-2.5 text-center text-[13px] font-bold text-white hover:border-primary hover:text-primary transition-colors sm:flex-initial"
              >
                Call Now
              </a>
              <a
                href="#quote-form"
                className="btn-animate flex-1 rounded-full bg-primary px-6 py-2.5 text-center text-[13px] font-bold text-white hover:bg-primary/90 transition-colors sm:flex-initial"
              >
                Get Free Quote →
              </a>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
