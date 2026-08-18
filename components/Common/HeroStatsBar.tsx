"use client";

import { useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";

/**
 * Small icon set for this bar — real stroke-based SVG icons (Lucide's path
 * data, ISC licensed: https://lucide.dev) instead of emoji, which render
 * inconsistently across OS/browsers and can't take a brand color. No new
 * dependency: just the paths we actually use, inlined.
 */
function ShieldCheckIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
      <path d="m9 12 2 2 4-4" />
    </svg>
  );
}

function BadgeCheckIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z" />
      <path d="m9 12 2 2 4-4" />
    </svg>
  );
}

function TrophyIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M10 14.66V17a1 1 0 0 1-1 1 2 2 0 0 0-2 2v2" />
      <path d="M14 14.66V17a1 1 0 0 0 1 1 2 2 0 0 1 2 2v2" />
      <path d="M17.916 10H19.5A2.5 2.5 0 0 0 22 7.5V5a1 1 0 0 0-1-1h-3" />
      <path d="M4 22h16" />
      <path d="M6 9a6 6 0 0 0 12 0V3a1 1 0 0 0-1-1H7a1 1 0 0 0-1 1z" />
      <path d="M6.084 10H4.5A2.5 2.5 0 0 1 2 7.5V5a1 1 0 0 1 1-1h3" />
    </svg>
  );
}

function WrenchIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.106-3.105c.32-.322.863-.22.983.218a6 6 0 0 1-8.259 7.057l-7.91 7.91a1 1 0 0 1-2.999-3l7.91-7.91a6 6 0 0 1 7.057-8.259c.438.12.54.662.219.984z" />
    </svg>
  );
}

/**
 * Counts up from 0 to `to` once the number scrolls into view. Runs once
 * (won't re-trigger on scroll back up/down) so it reads as a one-time
 * "reveal" instead of a distracting loop.
 */
function AnimatedNumber({
  to,
  suffix = "",
  formatThousands = false,
  duration = 1.4,
}: {
  to: number;
  suffix?: string;
  formatThousands?: boolean;
  duration?: number;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!inView) return;
    let frame: number;
    let start: number | null = null;

    const tick = (ts: number) => {
      if (start === null) start = ts;
      const progress = Math.min((ts - start) / (duration * 1000), 1);
      const eased = 1 - Math.pow(1 - progress, 3); // ease-out cubic
      setValue(Math.round(eased * to));
      if (progress < 1) frame = requestAnimationFrame(tick);
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [inView, to, duration]);

  return (
    <span ref={ref}>
      {formatThousands ? value.toLocaleString("en-US") : value}
      {suffix}
    </span>
  );
}

export type HeroStatsBarProps = {
  guaranteeWeeks?: number;
  yearsInBusiness?: number;
  jobsCompleted?: number;
};

/**
 * Floating stats card that bridges the hero and the section below it —
 * a dedicated bar (not badges crammed into the hero copy) so the numbers
 * read as real credentials, with a one-time count-up animation for polish.
 */
export default function HeroStatsBar({
  guaranteeWeeks = 2,
  yearsInBusiness = 8,
  jobsCompleted = 5000,
}: HeroStatsBarProps) {
  // Same classes on every cell, on purpose — four badges that used to be
  // different sizes/colors/fonts is exactly what read as broken. Only the
  // content changes between cells now, never the styling.
  const cellClass =
    "flex flex-col items-center justify-center gap-1.5 bg-white px-4 py-6 text-center sm:py-7";
  const iconWrapClass =
    "mb-1 flex h-11 w-11 items-center justify-center rounded-full bg-primary/10 text-primary";
  const iconClass = "h-5 w-5";
  const headlineClass = "text-2xl font-extrabold text-black sm:text-3xl";
  const captionClass = "text-xs font-bold uppercase tracking-wider text-body-color";

  return (
    <div className="relative z-20">
      <div className="container -mt-9 md:-mt-12">
        <div className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-stroke bg-stroke shadow-2xl shadow-black/10 md:grid-cols-4">
          <div className={cellClass}>
            <div className={iconWrapClass}>
              <ShieldCheckIcon className={iconClass} />
            </div>
            <span className={headlineClass}>Licensed</span>
            <span className={captionClass}>&amp; Insured</span>
          </div>

          <div className={cellClass}>
            <div className={iconWrapClass}>
              <BadgeCheckIcon className={iconClass} />
            </div>
            <span className={headlineClass}>
              <AnimatedNumber to={guaranteeWeeks} />-Week
            </span>
            <span className={captionClass}>Guarantee</span>
          </div>

          <div className={cellClass}>
            <div className={iconWrapClass}>
              <TrophyIcon className={iconClass} />
            </div>
            <span className={headlineClass}>
              <AnimatedNumber to={yearsInBusiness} suffix="+" /> Years
            </span>
            <span className={captionClass}>In Business</span>
          </div>

          <div className={cellClass}>
            <div className={iconWrapClass}>
              <WrenchIcon className={iconClass} />
            </div>
            <span className={headlineClass}>
              <AnimatedNumber to={jobsCompleted} suffix="+" formatThousands />
            </span>
            <span className={captionClass}>Jobs Done</span>
          </div>
        </div>
      </div>
    </div>
  );
}
