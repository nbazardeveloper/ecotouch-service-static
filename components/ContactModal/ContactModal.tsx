"use client";
import { motion, AnimatePresence } from "framer-motion";

const ContactModal = ({
  isOpen,
  onClose,
  loyaltyProgram = "",
}: {
  isOpen: boolean;
  onClose: () => void;
  loyaltyProgram?: string;
  /** Kept for call-site compatibility; the CRM iframe form doesn't use them. */
  service?: string;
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
            className="relative w-full max-w-[600px] rounded-2xl bg-[#1E232E] p-4 md:p-6 shadow-2xl overflow-y-auto max-h-[90vh] border border-white/10"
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

            {loyaltyProgram && (
              <p className="mb-4 text-center text-sm font-semibold text-primary">
                Program: {loyaltyProgram}
              </p>
            )}

            <iframe
              src="https://app.servicewizardapp.com/embed/form/W5lZaWDRLk9ohITzqIwf"
              width="100%"
              height="700"
              className="rounded-xl border-0"
              title="Get a Free Quote"
            />
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default ContactModal;
