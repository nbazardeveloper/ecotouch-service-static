"use client";
import React, { useEffect, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";

const IFRAME_HEIGHT_CLASSES =
  "w-full h-[clamp(420px,68vh,820px)] md:h-[clamp(420px,58vh,560px)] rounded-xl";

const Hero = () => {
  // The quote form is a heavy third-party iframe (ServiceWizardApp) and it's
  // the very first thing rendered above the fold. Loading it immediately
  // competes for bandwidth with the hero image and fonts, which are more
  // critical for perceived speed / LCP. Deferring it until the page has
  // finished its own load (plus a short buffer) keeps the initial paint
  // fast while still getting the form in front of the visitor within a
  // second or two — a skeleton placeholder holds the exact same height so
  // there's no layout shift when it swaps in.
  const [showForm, setShowForm] = useState(false);

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;
    const reveal = () => {
      timer = setTimeout(() => setShowForm(true), 400);
    };
    if (document.readyState === "complete") {
      reveal();
    } else {
      window.addEventListener("load", reveal, { once: true });
    }
    return () => {
      window.removeEventListener("load", reveal);
      clearTimeout(timer);
    };
  }, []);

  const offers = [
    { badge: "25%", label: "First Visit" },
    { badge: "25%", label: "Neighbor Deal" },
    { badge: "20%", label: "Home Care Club" },
    { badge: "50%", label: "Window Combo" },
  ];

  return (
    <section
      id="home"
      className="relative z-10 flex min-h-screen [@media(max-height:820px)]:min-h-fit items-center justify-center overflow-hidden bg-black pt-[160px] pb-8 md:pt-[180px] md:pb-14 [@media(max-height:820px)]:pt-[120px] [@media(max-height:820px)]:pb-8"
    >
      {/* BACKGROUND */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 z-[1] bg-gradient-to-r from-black/70 via-black/50 to-black/15" />
        <motion.div
          initial={{ scale: 1.1, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          className="relative h-full w-full"
        >
          <Image
            src="/images/hero/cleaning-bg.webp"
            alt="Exterior cleaning"
            fill
            priority
            className="object-cover opacity-50"
          />
        </motion.div>
      </div>

      <div className="container relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-6 lg:gap-16">

          {/* LEFT */}
          <motion.div
            className="flex-1 text-white text-center lg:text-left"
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-primary/40 bg-primary/10 px-4 py-1.5 mb-4">
              <span className="h-1.5 w-1.5 rounded-full bg-primary" />
              <span className="text-[11px] font-semibold text-white tracking-wider uppercase">
                Chicago &amp; Surrounding Suburbs
              </span>
            </div>

            <div className="flex items-center gap-4 justify-center lg:justify-start mb-4 flex-wrap">
              {["✓ Licensed & Insured", "★ 5-Star Rated", "🌿 Eco-Friendly"].map((t, i) => (
                <span key={i} className="text-[11px] text-white/70 font-medium tracking-wide">{t}</span>
              ))}
            </div>

            <h1 className="mb-4 text-3xl sm:text-5xl lg:text-[52px] leading-[1.05] drop-shadow-md">
              Eco-Friendly<br />
              Exterior Care<br />
              <span className="text-emerald-400">Chicago</span><br />
              &amp; Surrounding Suburbs
            </h1>

            <p className="mb-5 max-w-[460px] mx-auto lg:mx-0 text-[14px] text-white leading-relaxed">
              Where quality becomes visible. Professional cleaning services
              that protect your home and the environment.
            </p>

            <div className="flex flex-wrap gap-2 justify-center lg:justify-start">
              {offers.map((offer, i) => (
                <a
                  key={i}
                  href="#pricing"
                  className="flex items-center gap-2 rounded-full bg-black/40 border border-white/15 hover:border-primary/60 hover:bg-primary/10 px-3 py-1.5 transition-all group"
                >
                  <span className="rounded-full bg-primary text-white text-[10px] font-bold px-2 py-0.5 leading-none group-hover:bg-yellow-400 group-hover:text-black transition-colors">
                    {offer.badge}
                  </span>
                  <span className="text-[11px] text-white/65 font-medium group-hover:text-white transition-colors">
                    {offer.label}
                  </span>
                </a>
              ))}
              <a
                href="#pricing"
                className="flex items-center px-3 py-1.5 text-[11px] text-white hover:text-primary underline underline-offset-2 transition-colors"
              >
                All offers →
              </a>
            </div>
          </motion.div>

          {/* RIGHT: Form */}
          <motion.div
            className="relative w-full lg:w-[440px] shrink-0 max-w-[530px] mx-auto lg:mx-0"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.45 }}
          >
            {/* Eye-catching first-visit discount badge — the strongest, no-conditions offer */}
            <motion.a
              href="#pricing"
              className="absolute -top-3 -right-3 sm:-top-5 sm:-right-5 z-20 flex h-16 w-16 sm:h-24 sm:w-24 rotate-6 flex-col items-center justify-center rounded-full border-4 border-white bg-gradient-to-br from-yellow-400 to-orange-500 shadow-2xl hover:rotate-0 transition-transform"
              animate={{ scale: [1, 1.08, 1] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
            >
              <span className="text-base sm:text-2xl font-extrabold leading-none text-black">25%</span>
              <span className="mt-0.5 text-center text-[7px] sm:text-[9px] font-bold leading-tight text-black">
                OFF YOUR<br />FIRST VISIT
              </span>
            </motion.a>

            <div className="rounded-2xl border border-white/10 bg-[#1E232E] p-3 md:p-4 shadow-2xl overflow-hidden">
              <div className="mb-3 text-center">
                <span className="inline-block bg-primary text-white text-[10px] font-bold tracking-[0.12em] uppercase px-3 py-1 rounded mb-2">
                  Free Estimate
                </span>
                <h3 className="text-white text-[18px] font-bold leading-tight">
                  Get Your Free Quote
                </h3>
                <p className="text-white/50 text-[11px] mt-0.5">Response within 2 hours</p>
              </div>

              {showForm ? (
                <iframe
                  src="https://app.servicewizardapp.com/embed/form/UF5iNeh9Oiv0N0tdgL1X"
                  className={`${IFRAME_HEIGHT_CLASSES} border-0`}
                  title="Get Your Free Quote"
                />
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
