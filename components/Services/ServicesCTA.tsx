"use client";

export default function ServicesCTA() {
  return (
    <div className="flex flex-wrap items-center gap-4">
      <button
        onClick={() => (window as any).openContactModal()}
        className="rounded-full bg-primary px-8 py-3 text-[14px] font-bold text-white hover:bg-opacity-90 transition-all shadow-lg"
      >
        Get a Free Quote →
      </button>
      <a
        href="tel:+12244464506"
        className="rounded-full border border-white/25 px-8 py-3 text-[14px] font-bold text-white hover:border-primary hover:text-primary transition-colors"
      >
        (224) 446-4506
      </a>
    </div>
  );
}