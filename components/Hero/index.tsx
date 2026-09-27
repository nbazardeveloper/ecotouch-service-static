"use client";
import React, { useEffect, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import GoogleReviewsBadge from "@/components/Common/GoogleReviewsBadge";
import HousecallProLeadForm from "@/components/LeadForm/HousecallProLeadForm";

const IFRAME_HEIGHT_CLASSES =
  "w-full h-[clamp(420px,68vh,820px)] md:h-[clamp(420px,58vh,560px)] rounded-xl";

const Hero = () => {
  // The quote form is a heavy third-party iframe (Housecall Pro). Loading
  // it during page load was the single biggest main-thread cost on mobile
  // (PageSpeed: ~2.7s TBT, LCP pushed past 15s). It now loads on the
  // visitor's first scroll/tap/keypress — which on a phone happens before
  // they reach the form, since it sits below the headline — or after a
  // few idle seconds as a fallback. The skeleton holds the same height so
  // there's no layout shift when it swaps in.
  const [showForm, setShowForm] = useState(false);

  useEffect(() => {
    const events = ["scroll", "pointerdown", "touchstart", "keydown", "mousemove"] as const;
    let timer: ReturnType<typeof setTimeout>;
    const reveal = () => {
      setShowForm(true);
      cleanup();
    };
    const cleanup = () => {
      events.forEach((e) => window.removeEventListener(e, reveal));
      window.removeEventListener("load", startFallback);
      clearTimeout(timer);
    };
    const startFallback = () => {
      timer = setTimeout(reveal, 6000);
    };
    events.forEach((e) => window.addEventListener(e, reveal, { once: true, passive: true }));
    if (document.readyState === "complete") {
      startFallback();
    } else {
      window.addEventListener("load", startFallback, { once: true });
    }
    return cleanup;
  }, []);

  return (
    <section
      id="home"
      className="relative z-10 flex min-h-screen [@media(max-height:820px)]:min-h-fit items-center justify-center overflow-hidden bg-black pt-[160px] pb-8 md:pt-[180px] md:pb-14 [@media(max-height:820px)]:pt-[150px] [@media(max-height:820px)]:pb-16 [@media(max-height:820px)]:lg:pt-[230px]"
    >
      {/* BACKGROUND */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 z-[1] bg-gradient-to-r from-black/70 via-black/50 to-black/15" />
        {/* No fade-in on the background or headline: both are LCP
            candidates, and starting them at opacity 0 meant nothing counted
            as painted until JS hydrated and the animation finished. */}
        <div className="relative h-full w-full">
          <Image
            src="/images/hero/cleaning-bg.webp"
            alt="Exterior cleaning"
            fill
            priority
            sizes="100vw"
            className="object-cover opacity-50"
          />
        </div>
      </div>

      <div className="container relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-6 lg:gap-16">

          {/* LEFT */}
          <div className="flex-1 text-white text-center lg:text-left">
            <div className="inline-flex items-center gap-2 rounded-full border border-primary/40 bg-primary/10 px-4 py-1.5 mb-4">
              <span className="h-1.5 w-1.5 rounded-full bg-primary" />
              <span className="text-[11px] font-semibold text-white tracking-wider uppercase">
                Chicago &amp; Surrounding Suburbs
              </span>
            </div>

            <h1 className="mb-4 text-3xl sm:text-5xl lg:text-[52px] leading-[1.05] drop-shadow-md">
              Window, Gutter &amp; Exterior<br />
              Cleaning That Makes<br />
              <span className="text-emerald-400">Your Home Shine</span>
            </h1>

            <p className="mb-5 max-w-[460px] lg:max-w-[520px] mx-auto lg:mx-0 text-[14px] lg:text-lg text-white leading-relaxed">
              Eco-friendly, streak-free results from a team Chicago homeowners
              have trusted for 8+ years and 5,000+ completed jobs.
            </p>

            {/* Real, computed Google rating — same badge used on every
                landing page, so it reads as consistent social proof. */}
            <div className="mb-6 flex justify-center lg:justify-start">
              <GoogleReviewsBadge />
            </div>

            <a
              href="#pricing"
              className="btn-animate inline-flex items-center gap-2 rounded-full bg-primary px-8 py-3.5 text-[15px] font-bold text-white hover:bg-primary/90 transition-all shadow-xl shadow-primary/30"
            >
              Get My Free Quote — 25% Off First Service →
            </a>
          </div>

          {/* RIGHT: Form */}
          <motion.div
            className="relative w-full lg:w-[440px] shrink-0 max-w-[530px] mx-auto lg:mx-0"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.45 }}
          >
            <div className="rounded-2xl border border-white/10 bg-[#1E232E] p-3 md:p-4 shadow-2xl overflow-hidden">
              <div className="mb-3 text-center">
                <span className="inline-block bg-primary text-white text-[10px] font-bold tracking-[0.12em] uppercase px-3 py-1 rounded mb-2">
                  25% Off First Service
                </span>
              </div>

              {showForm ? (
                <HousecallProLeadForm />
              ) : (
                <div className={`${IFRAME_HEIGHT_CLASSES} flex flex-col gap-3 bg-white/5 p-4 animate-pulse`}>
                  <div className="h-9 rounded-lg bg-white/10" />
                  <div className="h-9 rounded-lg bg-white/10" />
                  <div className="h-9 rounded-lg bg-white/10" />
                  <div className="h-24 rounded-lg bg-white/10" />
                  <div className="mt-auto h-11 rounded-lg bg-primary/30" />
                </div>
              )}
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default Hero;
