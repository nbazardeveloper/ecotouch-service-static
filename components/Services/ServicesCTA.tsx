"use client";

import { openContactModal } from "@/lib/contactModal";
import { trackPhoneClick } from "@/lib/gtagEvents";

export default function ServicesCTA({ inverted = false }: { inverted?: boolean }) {
  return (
    <div className="flex flex-wrap items-center justify-center gap-4">
      <button
        onClick={openContactModal}
        className={
          inverted
            ? "rounded-full bg-white px-8 py-3 text-[14px] font-bold text-primary hover:bg-gray-100 transition-all shadow-lg"
            : "rounded-full bg-primary px-8 py-3 text-[14px] font-bold text-white hover:bg-primary/90 transition-all shadow-lg"
        }
      >
        Get a Free Quote →
      </button>
      <a
        href="tel:+12244464506"
        onClick={trackPhoneClick}
        className={
          inverted
            ? "rounded-full border border-white/50 px-8 py-3 text-[14px] font-bold text-white hover:bg-white/10 hover:border-white transition-colors"
            : "rounded-full border border-white/25 px-8 py-3 text-[14px] font-bold text-white hover:border-primary hover:text-primary transition-colors"
        }
      >
        (224) 446-4506
      </a>
    </div>
  );
}