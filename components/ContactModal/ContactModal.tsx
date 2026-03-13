"use client";
import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";

const ContactModal = ({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) => {
  const [loading, setLoading] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const autoCompleteRef = useRef<HTMLInputElement>(null);

  const [formData, setFormData] = useState({
    name: "", phone: "", email: "",
    addressLine1: "", addressLine2: "",
    city: "", state: "", zip: "",
    typeOfCleaning: "Residential",
    squareFootage: "", preferredDate: "", notes: "",
  });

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
          city: getC("locality"),
          state: getC("administrative_area_level_1"),
          zip: getC("postal_code"),
        }));
      });
    };

    if ((window as any).google)  {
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

  // Маска телефона (США)
  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.replace(/[^\d]/g, "");
    let formatted = value;
    if (value.length > 3 && value.length <= 6) formatted = `(${value.slice(0, 3)}) ${value.slice(3)}`;
    else if (value.length > 6) formatted = `(${value.slice(0, 3)}) ${value.slice(3, 6)}-${value.slice(6, 10)}`;
    setFormData({ ...formData, phone: formatted });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const SCRIPT_URL = "https://script.google.com/macros/s/AKfycbyS834w-9JGJepF9VWkx-bMk6lqYtaHIhbFukZ2_5fkygN4GadcylrihBhXcq7iHK3S/exec";
      await fetch(SCRIPT_URL, {
        method: "POST",
        mode: "no-cors",
        headers: { "Content-Type": "text/plain" },
        body: JSON.stringify(formData),
      });
      setIsSubmitted(true);
      setTimeout(() => { setIsSubmitted(false); onClose(); }, 3000);
    } catch {
      alert("Error!");
    } finally {
      setLoading(false);
    }
  };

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
            <button onClick={onClose} className="absolute right-4 top-4 text-gray-400 hover:text-black transition-colors">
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
                <p className="mt-2 text-lg text-gray-600">We'll contact you shortly to confirm details.</p>
              </div>
            ) : (
              <>
                <h3 className="mb-6 text-2xl font-bold text-black text-center">Get a Free Quote</h3>

                <form onSubmit={handleSubmit} className="space-y-4 text-left">
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <input
                      required
                      type="text"
                      placeholder="Full Name *"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full rounded-lg border border-stroke bg-gray-50 px-4 py-3 text-black outline-none focus:border-primary transition-colors"
                    />
                    <input
                      required
                      type="tel"
                      placeholder="Phone Number *"
                      value={formData.phone}
                      onChange={handlePhoneChange}
                      className="w-full rounded-lg border border-stroke bg-gray-50 px-4 py-3 text-black outline-none focus:border-primary transition-colors"
                    />
                  </div>

                  <input
                    required
                    type="email"
                    placeholder="Email Address *"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full rounded-lg border border-stroke bg-gray-50 px-4 py-3 text-black outline-none focus:border-primary transition-colors"
                  />

                  <div>
                    <label className="mb-1 block text-xs font-bold text-gray-500 uppercase">Service Type</label>
                    <select
                      value={formData.typeOfCleaning}
                      onChange={(e) => setFormData({ ...formData, typeOfCleaning: e.target.value })}
                      className="w-full rounded-lg border border-stroke bg-gray-50 px-4 py-3 text-black outline-none cursor-pointer appearance-none focus:border-primary transition-colors"
                    >
                      <option value="Residential">Residential Cleaning</option>
                      <option value="Commercial">Commercial Cleaning</option>
                      <option value="Window Cleaning">Window Cleaning</option>
                      <option value="Pressure Washing">Pressure Wash</option>
                    </select>
                  </div>

                  <div>
                    <label className="mb-1 block text-xs font-bold text-gray-500 uppercase">Address Line 1</label>
                    <input
                      ref={autoCompleteRef}
                      placeholder="Start typing your address..."
                      className="w-full rounded-lg border border-stroke bg-gray-50 px-4 py-3 text-black focus:border-primary outline-none transition-colors"
                    />
                  </div>

                  <input
                    placeholder="Apt, Suite, Unit (Line 2)"
                    value={formData.addressLine2}
                    onChange={(e) => setFormData({ ...formData, addressLine2: e.target.value })}
                    className="w-full rounded-lg border border-stroke bg-gray-50 px-4 py-3 text-black outline-none focus:border-primary transition-colors"
                  />

                  <div className="grid grid-cols-3 gap-2">
                    <input
                      placeholder="City"
                      value={formData.city}
                      onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                      className="rounded-lg border border-stroke bg-gray-50 px-3 py-3 text-black outline-none focus:border-primary transition-colors"
                    />
                    <input
                      placeholder="State"
                      value={formData.state}
                      onChange={(e) => setFormData({ ...formData, state: e.target.value })}
                      className="rounded-lg border border-stroke bg-gray-50 px-3 py-3 text-black outline-none focus:border-primary transition-colors"
                    />
                    <input
                      placeholder="ZIP"
                      value={formData.zip}
                      onChange={(e) => setFormData({ ...formData, zip: e.target.value })}
                      className="rounded-lg border border-stroke bg-gray-50 px-3 py-3 text-black outline-none focus:border-primary transition-colors"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="mb-1 block text-xs font-bold text-gray-500 uppercase">Service Date</label>
                      <input
                        required
                        type="date"
                        value={formData.preferredDate}
                        onChange={(e) => setFormData({ ...formData, preferredDate: e.target.value })}
                        className="w-full rounded-lg border border-stroke bg-gray-50 px-4 py-3 text-black outline-none focus:border-primary transition-colors"
                      />
                    </div>
                    <div>
                      <label className="mb-1 block text-xs font-bold text-gray-500 uppercase">Square Footage</label>
                      <input
                        type="number"
                        placeholder="2500"
                        value={formData.squareFootage}
                        onChange={(e) => setFormData({ ...formData, squareFootage: e.target.value })}
                        className="w-full rounded-lg border border-stroke bg-gray-50 px-4 py-3 text-black outline-none focus:border-primary transition-colors"
                      />
                    </div>
                  </div>

                  <textarea
                    rows={2}
                    placeholder="Any special instructions or notes?"
                    value={formData.notes}
                    onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                    className="w-full rounded-lg border border-stroke bg-gray-50 px-4 py-3 text-black outline-none resize-none focus:border-primary transition-colors"
                  />

                  <button
                    type="submit"
                    disabled={loading}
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

