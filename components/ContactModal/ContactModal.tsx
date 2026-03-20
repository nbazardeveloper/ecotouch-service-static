"use client";
import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";

const ContactModal = ({
  isOpen,
  onClose,
  loyaltyProgram = "",
}: {
  isOpen: boolean;
  onClose: () => void;
  loyaltyProgram?: string;
}) => {
  const [loading, setLoading] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [consent, setConsent] = useState(false);
  const autoCompleteRef = useRef<HTMLInputElement>(null);

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    addressLine1: "",
    notes: "",
    loyaltyProgram: "",
  });

  // Синхронизируем loyaltyProgram при открытии
  useEffect(() => {
    if (isOpen) {
      setFormData((prev) => ({ ...prev, loyaltyProgram }));
    }
  }, [isOpen, loyaltyProgram]);

  // Google Autocomplete
  useEffect(() => {
    if (!isOpen) return;

    const initAutocomplete = () => {
      if (!(window as any).google || !autoCompleteRef.current) return;

      const autocomplete = new (window as any).google.maps.places.Autocomplete(
        autoCompleteRef.current,
        {
          componentRestrictions: { country: "us" },
          fields: ["address_components", "formatted_address"],
        }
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
        if ((window as any).google) {
          clearInterval(interval);
          initAutocomplete();
        }
      }, 100);
      return () => clearInterval(interval);
    }
  }, [isOpen]);

  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.replace(/[^\d]/g, "");
    let formatted = value;
    if (value.length > 3 && value.length <= 6)
      formatted = `(${value.slice(0, 3)}) ${value.slice(3)}`;
    else if (value.length > 6)
      formatted = `(${value.slice(0, 3)}) ${value.slice(3, 6)}-${value.slice(6, 10)}`;
    setFormData({ ...formData, phone: formatted });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!consent) return;
    setLoading(true);
    try {
      const SCRIPT_URL =
        "https://script.google.com/macros/s/AKfycbzCwPPBpRFgwe1LhkTUfiS22Nl3qV-1XE1tI9-YtT0DDkG8VO7DYijpeJl3IK1UupJK/exec";
      await fetch(SCRIPT_URL, {
        method: "POST",
        mode: "no-cors",
        headers: { "Content-Type": "text/plain" },
        body: JSON.stringify(formData),
      });
     setIsSubmitted(true);
setFormData({ name: "", phone: "", email: "", addressLine1: "", notes: "", loyaltyProgram: "" });
setConsent(false);
setTimeout(() => { setIsSubmitted(false); onClose(); }, 3000);
    } catch {
      alert("Error submitting form. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const inputClass =
    "w-full rounded-lg border border-stroke bg-gray-50 px-4 py-3 text-black outline-none focus:border-primary transition-colors";

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[99999] flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-black/60 backdrop-blur-md"
            onClick={onClose}
          />

          <motion.div
            initial={{ scale: 0.9, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0, y: 20 }}
            className="relative w-full max-w-[600px] rounded-2xl bg-white p-8 shadow-2xl overflow-y-auto max-h-[90vh]"
          >
            <button
              onClick={onClose}
              className="absolute right-4 top-4 text-gray-400 hover:text-black transition-colors"
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M18 6L6 18M6 6l12 12" />
              </svg>
            </button>

            {isSubmitted ? (
              <div className="py-12 text-center">
                <div className="mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-green-100 text-green-500">
                  <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                </div>
                <h3 className="text-3xl font-bold text-black">Request Sent!</h3>
                <p className="mt-2 text-lg text-gray-600">
                  We'll contact you shortly to confirm details.
                </p>
              </div>
            ) : (
              <>
                <h3 className="mb-2 text-2xl font-bold text-black text-center">
                  Get a Free Quote
                </h3>

                {/* Показываем выбранную программу если есть */}
                {loyaltyProgram && (
                  <p className="mb-6 text-center text-sm font-semibold text-primary">
                    Program: {loyaltyProgram}
                  </p>
                )}

                <form onSubmit={handleSubmit} className="space-y-4 text-left">
                  <input
                    required
                    type="text"
                    placeholder="Full Name *"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className={inputClass}
                  />
                  <input
                    required
                    type="tel"
                    placeholder="Phone Number *"
                    value={formData.phone}
                    onChange={handlePhoneChange}
                    className={inputClass}
                  />
                  <input
                    required
                    type="email"
                    placeholder="Email Address *"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className={inputClass}
                  />
                  <input
                    ref={autoCompleteRef}
                    required
                    type="text"
                    placeholder="Service Address *"
                    value={formData.addressLine1}
                    onChange={(e) => setFormData({ ...formData, addressLine1: e.target.value })}
                    className={inputClass}
                  />
                  <textarea
                    rows={2}
                    placeholder="Notes or special requests"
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
                        type="checkbox"
                        checked={consent}
                        onChange={(e) => setConsent(e.target.checked)}
                        className="sr-only"
                      />
                      <div
                        className={`h-4 w-4 rounded border transition-all ${
                          consent
                            ? "bg-primary border-primary"
                            : "border-stroke bg-gray-50 group-hover:border-primary"
                        } flex items-center justify-center`}
                      >
                        {consent && (
                          <svg width="9" height="9" viewBox="0 0 12 12" fill="none">
                            <polyline
                              points="2 6 5 9 10 3"
                              stroke="white"
                              strokeWidth="2"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                          </svg>
                        )}
                      </div>
                    </div>
                    <span className="text-[12px] text-body-color leading-relaxed">
                      By submitting this form, I consent to be contacted about my inquiry. See our{" "}
                      <Link
                        href="/privacy-policy"
                        className="text-primary underline underline-offset-2 hover:opacity-80 transition-colors"
                      >
                        Privacy Policy
                      </Link>
                      .
                    </span>
                  </label>

                  <button
                    type="submit"
                    disabled={loading || !consent}
                    className="mt-2 w-full rounded-full bg-primary py-4 font-bold text-white transition-all hover:bg-opacity-90 active:scale-95 disabled:bg-opacity-50 shadow-lg"
                  >
                    {loading ? "Sending Request..." : "Submit Request"}
                  </button>
                </form>
              </>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default ContactModal;