"use client";
import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { Metadata } from "next";

export default function ContactPage() {
  const [loading, setLoading] = useState(false);
  const [showToast, setShowToast] = useState(false);
  const [consent, setConsent] = useState(false);
  const autoCompleteRef = useRef<HTMLInputElement>(null);

  const emptyForm = {
    name: "", phone: "", email: "", addressLine1: "", notes: "",
    loyaltyProgram: "",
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
          addressLine1: `${getC("street_number")} ${getC("route")}`.trim(),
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
        body: JSON.stringify(formData),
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

  const inputClass = "w-full rounded-lg border border-stroke bg-gray-50 px-4 py-3 text-black outline-none focus:border-primary transition-colors text-[14px]";

  return (
    <>
      {/* Toast */}
      {showToast && (
        <div className="fixed bottom-6 right-6 z-[99999] flex items-start gap-3 rounded-2xl bg-black/80 backdrop-blur-md border border-white/10 px-5 py-4 shadow-2xl max-w-[300px]">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary/20 border border-primary/50">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#00674F" strokeWidth="2.5">
              <polyline points="20 6 9 17 4 12" />
            </svg>
          </div>
          <div>
            <p className="text-white font-bold text-[14px]">Request Sent!</p>
            <p className="text-white/55 text-[12px] mt-0.5">We'll contact you shortly.</p>
          </div>
          <button onClick={() => setShowToast(false)} className="ml-2 text-white/30 hover:text-white transition-colors">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M18 6L6 18M6 6l12 12" />
            </svg>
          </button>
        </div>
      )}

      {/* Hero */}
      <section className="relative bg-[#1E232E] pt-48 pb-20 overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-20 left-10 h-64 w-64 rounded-full bg-primary blur-3xl" />
          <div className="absolute bottom-0 right-20 h-48 w-48 rounded-full bg-primary blur-3xl" />
        </div>
        <div className="container relative z-10 text-center">
          <span className="inline-block mb-4 text-sm font-bold uppercase tracking-widest text-primary">
            Get In Touch
          </span>
          <h1 className="text-4xl font-bold text-white sm:text-5xl md:text-[52px] leading-tight mb-4">
            Contact Us
          </h1>
          <p className="text-white/60 text-base max-w-[520px] mx-auto leading-relaxed">
            Ready to get started? Fill out the form below and we'll get back to you within 2 hours.
          </p>
        </div>
      </section>

      {/* Main content */}
      <section className="py-20 bg-gray-light/30">
        <div className="container">
          <div className="flex flex-col lg:flex-row gap-12 items-start">

            {/* LEFT — Info */}
            <div className="w-full lg:w-[380px] shrink-0 space-y-6">

              {/* Contact cards */}
              {[
                {
                  icon: (
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.81 19.79 19.79 0 01.01 1.18 2 2 0 012 0h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.09 7.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z" />
                    </svg>
                  ),
                  label: "Phone",
                  value: "(224) 446-4506",
                  href: "tel:+12244464506",
                },
                {
                  icon: (
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                      <polyline points="22,6 12,13 2,6" />
                    </svg>
                  ),
                  label: "Email",
                  value: "ecotouchservicecom@gmail.com",
                  href: "mailto:ecotouchservicecom@gmail.com",
                },
                {
                  icon: (
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" />
                      <circle cx="12" cy="10" r="3" />
                    </svg>
                  ),
                  label: "Address",
                  value: "1202 Williamsbury Dr, Crystal Lake, IL 60012",
                  href: null,
                },
                {
                  icon: (
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <circle cx="12" cy="12" r="10" />
                      <polyline points="12 6 12 12 16 14" />
                    </svg>
                  ),
                  label: "Working Hours",
                  value: "Mon – Sat: 8:00 AM – 7:00 PM",
                  href: null,
                },
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-4 rounded-2xl bg-white p-5 border border-stroke shadow-one">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    {item.icon}
                  </div>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-body-color mb-1">{item.label}</p>
                    {item.href ? (
                      <a href={item.href} className="text-sm font-semibold text-black hover:text-primary transition-colors">
                        {item.value}
                      </a>
                    ) : (
                      <p className="text-sm font-semibold text-black">{item.value}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* RIGHT — Form */}
            <div className="flex-1 rounded-2xl bg-white p-8 md:p-10 border border-stroke shadow-one">
              <h2 className="text-2xl font-bold text-black mb-2">Get a Free Quote</h2>
              <p className="text-sm text-body-color mb-8">Fill out the form and we'll contact you within 2 hours.</p>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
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
                </div>

                <input
                  required type="email" placeholder="Email Address *"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className={inputClass}
                />

                <input
                  ref={autoCompleteRef} required type="text"
                  placeholder="Service Address *"
                  value={formData.addressLine1}
                  onChange={(e) => setFormData({ ...formData, addressLine1: e.target.value })}
                  className={inputClass}
                />

                <textarea
                  rows={4} placeholder="Notes or special requests"
                  value={formData.notes}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                  className={`${inputClass} resize-none`}
                />

                <p className="text-[11px] text-body-color italic border-l-2 border-primary/40 pl-3 leading-relaxed">
                  *Please mention coupon when calling. Present coupon at time of service.
                  Not valid with any other offer, or prior service.
                </p>

                <label className="flex items-start gap-2.5 cursor-pointer group">
                  <div className="relative mt-[3px] shrink-0">
                    <input
                      type="checkbox" checked={consent}
                      onChange={(e) => setConsent(e.target.checked)}
                      className="sr-only"
                    />
                    <div className={`h-4 w-4 rounded border transition-all ${
                      consent ? "bg-primary border-primary" : "border-stroke bg-gray-50 group-hover:border-primary"
                    } flex items-center justify-center`}>
                      {consent && (
                        <svg width="9" height="9" viewBox="0 0 12 12" fill="none">
                          <polyline points="2 6 5 9 10 3" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      )}
                    </div>
                  </div>
                  <span className="text-[12px] text-body-color leading-relaxed">
                    By submitting this form, I consent to be contacted about my inquiry. See our{" "}
                    <Link href="/privacy-policy" className="text-primary underline underline-offset-2 hover:opacity-80 transition-colors">
                      Privacy Policy
                    </Link>.
                  </span>
                </label>

                <button
                  type="submit" disabled={loading || !consent}
                  className="w-full rounded-full bg-primary py-4 text-[14px] font-bold text-white transition-all hover:bg-opacity-90 active:scale-95 disabled:opacity-40 disabled:cursor-not-allowed shadow-lg"
                >
                  {loading ? "Sending…" : "Submit Request →"}
                </button>
              </form>
            </div>

          </div>
        </div>
      </section>
    </>
  );
}