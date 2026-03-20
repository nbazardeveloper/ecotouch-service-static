"use client";
import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";

const Hero = () => {
  const [loading, setLoading] = useState(false);
  const [showToast, setShowToast] = useState(false);
  const [consent, setConsent] = useState(false);
  const autoCompleteRef = useRef<HTMLInputElement>(null);

  const emptyForm = {
    name: "", phone: "", email: "", address: "", notes: "",
    addressLine1: "", addressLine2: "",
    city: "", state: "", zip: "",
    typeOfCleaning: "Residential", squareFootage: "", preferredDate: "",
  };

  const [formData, setFormData] = useState(emptyForm);

  useEffect(() => {
    const initAutocomplete = () => {
      if (!(window as any).google || !autoCompleteRef.current) return;
      const autocomplete = new (window as any).google.maps.places.Autocomplete(
        autoCompleteRef.current,
        { componentRestrictions: { country: "us" }, fields: ["address_components", "formatted_address"] }
      );
      autocomplete.addListener("place_changed", () => {
        const place = autocomplete.getPlace();
        if (!place.address_components) return;
        const getC = (t: string) =>
          place.address_components?.find((c: any) => c.types.includes(t))?.long_name || "";
        setFormData((prev) => ({
          ...prev,
          address: place.formatted_address || "",
          addressLine1: `${getC("street_number")} ${getC("route")}`.trim(),
          city: getC("locality"),
          state: getC("administrative_area_level_1"),
          zip: getC("postal_code"),
        }));
      });
    };
    if ((window as any).google) {
      initAutocomplete();
    } else {
      const interval = setInterval(() => {
        if ((window as any).google) { clearInterval(interval); initAutocomplete(); }
      }, 100);
      return () => clearInterval(interval);
    }
  }, []);

  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.replace(/[^\d]/g, "");
    let formatted = value;
    if (value.length > 3 && value.length <= 6) formatted = `(${value.slice(0, 3)}) ${value.slice(3)}`;
    else if (value.length > 6) formatted = `(${value.slice(0, 3)}) ${value.slice(3, 6)}-${value.slice(6, 10)}`;
    setFormData({ ...formData, phone: formatted });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!consent) return;
    setLoading(true);
    try {
      const SCRIPT_URL = "https://script.google.com/macros/s/AKfycbzCwPPBpRFgwe1LhkTUfiS22Nl3qV-1XE1tI9-YtT0DDkG8VO7DYijpeJl3IK1UupJK/exec";
      await fetch(SCRIPT_URL, {
        method: "POST", mode: "no-cors",
        headers: { "Content-Type": "text/plain" },
        body: JSON.stringify({ ...formData, loyaltyProgram: "" }),
      });
      setFormData(emptyForm);
      setConsent(false);
      setShowToast(true);
      setTimeout(() => setShowToast(false), 5000);
    } catch {
      alert("Error submitting form. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const inputClass =
    "w-full rounded-lg border border-white/30 bg-white/20 px-4 py-2.5 text-white placeholder-white/70 outline-none focus:border-primary focus:bg-white/25 transition-colors text-[14px]";

  const offers = [
    { badge: "25%", label: "First Visit" },
    { badge: "25%", label: "Neighbor Deal" },
    { badge: "20%", label: "Home Care Club" },
    { badge: "50%", label: "Window Combo" },
  ];

  return (
    <section
      id="home"
      className="relative z-10 flex min-h-screen items-center justify-center overflow-hidden bg-black pt-[160px] pb-8 md:pt-[180px] md:pb-14"
    >
      {/* Toast уведомление */}
      <AnimatePresence>
        {showToast && (
          <motion.div
            initial={{ opacity: 0, y: 20, x: 20 }}
            animate={{ opacity: 1, y: 0, x: 0 }}
            exit={{ opacity: 0, y: 20, x: 20 }}
            className="fixed bottom-6 right-6 z-[99999] flex items-start gap-3 rounded-2xl bg-black/70 backdrop-blur-md border border-white/10 px-5 py-4 shadow-2xl max-w-[300px]"
          >
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary/20 border border-primary/50">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#00674F" strokeWidth="2.5">
                <polyline points="20 6 9 17 4 12" />
              </svg>
            </div>
            <div>
              <p className="text-white font-bold text-[14px]">Request Sent!</p>
              <p className="text-white/55 text-[12px] mt-0.5">We'll contact you shortly.</p>
            </div>
            <button
              onClick={() => setShowToast(false)}
              className="ml-2 text-white/30 hover:text-white transition-colors shrink-0"
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M18 6L6 18M6 6l12 12" />
              </svg>
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* BACKGROUND */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 z-[1] bg-gradient-to-r from-black/70 via-black/50 to-black/15" />
        <motion.div
          initial={{ scale: 1.1, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          className="h-full w-full"
        >
          <img
            src="/images/hero/cleaning-bg.jpg"
            alt="Exterior cleaning"
            className="h-full w-full object-cover opacity-50"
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

            <h1 className="mb-4 text-3xl sm:text-5xl lg:text-[52px] leading-[1.05] drop-shadow-md">
              Eco-Friendly<br />
              Exterior Care<br />
              <span className="text-emerald-400">Chicago</span><br />
              &amp; Surrounding Suburbs
            </h1>

            <p className="mb-5 max-w-[460px] mx-auto lg:mx-0 text-[14px] text-white/65 leading-relaxed">
              Where quality becomes visible. Professional cleaning services
              that protect your home and the environment.
            </p>

            <div className="flex items-center gap-4 justify-center lg:justify-start mb-5 flex-wrap">
              {["✓ Licensed & Insured", "★ 5-Star Rated", "🌿 Eco-Friendly"].map((t, i) => (
                <span key={i} className="text-[11px] text-white/30 font-medium tracking-wide">{t}</span>
              ))}
            </div>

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
                className="flex items-center px-3 py-1.5 text-[11px] text-primary/60 hover:text-primary underline underline-offset-2 transition-colors"
              >
                All offers →
              </a>
            </div>
          </motion.div>

          {/* RIGHT: Form */}
          <motion.div
            className="w-full lg:w-[390px] shrink-0 max-w-[480px] mx-auto lg:mx-0"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.45 }}
          >
            <div className="rounded-2xl border border-white/10 bg-black/70 backdrop-blur-md p-4 md:p-6 shadow-2xl">
              <div className="mb-4 text-center">
                <span className="inline-block bg-primary text-white text-[10px] font-bold tracking-[0.12em] uppercase px-3 py-1 rounded mb-2">
                  Free Estimate
                </span>
                <h3 className="text-white text-[18px] font-bold leading-tight">
                  Get Your Free Quote
                </h3>
                <p className="text-white/50 text-[11px] mt-0.5">Response within 2 hours</p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-2.5">
                <input
                  required type="text" placeholder="Full Name *"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className={inputClass}
                />
                <input
                  required type="tel" placeholder="Phone Number *"
                  value={formData.phone} onChange={handlePhoneChange}
                  className={inputClass}
                />
                <input
                  required type="email" placeholder="Email Address *"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className={inputClass}
                />
                <input
                  ref={autoCompleteRef} required type="text"
                  placeholder="Service Address *"
                  value={formData.address}
                  onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                  className={inputClass}
                />
                <textarea
                  rows={2} placeholder="Notes or special requests"
                  value={formData.notes}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                  className={`${inputClass} resize-none`}
                />

                <label className="flex items-start gap-2.5 cursor-pointer group">
                  <div className="relative mt-[3px] shrink-0">
                    <input
                      type="checkbox" checked={consent}
                      onChange={(e) => setConsent(e.target.checked)}
                      className="sr-only"
                    />
                    <div className={`h-4 w-4 rounded border transition-all ${
                      consent ? "bg-primary border-primary" : "border-white/30 bg-white/10 group-hover:border-white/50"
                    } flex items-center justify-center`}>
                      {consent && (
                        <svg width="9" height="9" viewBox="0 0 12 12" fill="none">
                          <polyline points="2 6 5 9 10 3" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      )}
                    </div>
                  </div>
                  <span className="text-[11px] text-white/50 leading-relaxed">
                    By submitting this form, I consent to be contacted about my inquiry. See our{" "}
                    <Link href="/privacy-policy" className="text-primary/80 underline underline-offset-2 hover:text-primary transition-colors">
                      Privacy Policy
                    </Link>.
                  </span>
                </label>

                <button
                  type="submit" disabled={loading || !consent}
                  className="w-full rounded-full bg-primary py-3 text-[14px] font-bold text-white transition-all hover:bg-opacity-90 active:scale-95 disabled:opacity-40 disabled:cursor-not-allowed shadow-lg"
                >
                  {loading ? "Sending…" : "Get My Free Quote →"}
                </button>
              </form>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default Hero;