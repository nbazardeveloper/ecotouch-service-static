"use client";
import { motion, AnimatePresence } from "framer-motion";
import QuoteLeadForm from "@/components/LeadForm/QuoteLeadForm";

const ContactModal = ({
  isOpen,
  onClose,
  loyaltyProgram = "",
  service = "General Inquiry",
  source = "contact-modal",
}: {
  isOpen: boolean;
  onClose: () => void;
  loyaltyProgram?: string;
  /** Human-readable service name sent in the lead payload, e.g. "Gutter Cleaning". */
  service?: string;
  /** Short tag identifying which part of the site opened the modal. */
  source?: string;
}) => {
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
            className="relative w-full max-w-[480px] rounded-2xl bg-[#1E232E] p-6 md:p-8 shadow-2xl overflow-y-auto max-h-[90vh] border border-white/10"
          >
            <button
              onClick={onClose}
              className="absolute right-4 top-4 z-10 text-white/50 hover:text-white transition-colors"
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M18 6L6 18M6 6l12 12" />
              </svg>
            </button>

            <h3 className="mb-2 text-2xl font-bold text-white text-center">
              Get a Free Quote
            </h3>
            <p className="mb-6 text-center text-sm text-white/50">
              We respond within 2 hours — no obligation.
            </p>

            {loyaltyProgram && (
              <p className="mb-4 -mt-3 text-center text-sm font-semibold text-primary">
                Program: {loyaltyProgram}
              </p>
            )}

            <QuoteLeadForm
              service={loyaltyProgram ? `${service} — ${loyaltyProgram}` : service}
              source={source}
            />
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default ContactModal;
