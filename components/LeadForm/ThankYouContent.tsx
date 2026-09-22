import Link from "next/link";

export type ThankYouContentProps = {
  /** Lowercase service phrase slotted into the confirmation copy, e.g. "gutter cleaning".
   *  Omit for a generic, service-agnostic confirmation (e.g. the universal /thank-you page). */
  serviceName?: string;
  /** Phone number shown as the primary CTA. */
  phoneDisplay?: string;
  phoneHref?: string;
};

// NOTE: this page intentionally does NOT fire a Google Ads conversion —
// that happens on successful form submit (see trackFormSubmit() in
// lib/gtagEvents.ts, called from QuoteLeadForm.tsx) so the conversion
// timestamp matches the real action instead of depending on this page
// finishing its navigation. If you later prefer a page-view-based
// conversion instead, remove the submit-time trackFormSubmit() call and
// add the gtag conversion snippet here instead — don't run both, or leads
// will be double-counted.
export default function ThankYouContent({
  serviceName,
  phoneDisplay = "(224) 446-4506",
  phoneHref = "tel:+12244464506",
}: ThankYouContentProps) {
  return (
    <section className="relative bg-[#1E232E] pt-48 pb-24 min-h-[70vh] flex items-center">
      <div className="container text-center">
        <span className="mb-4 inline-flex h-16 w-16 items-center justify-center rounded-full bg-primary text-2xl text-white mx-auto">
          ✓
        </span>
        <h1 className="mb-4 text-3xl font-bold text-white sm:text-4xl">
          Thanks — your request is in!
        </h1>
        <p className="mb-8 mx-auto max-w-[480px] text-base text-white/60 leading-relaxed">
          We&apos;ll reach out within 2 hours to confirm your free {serviceName ? `${serviceName} ` : ""}quote.
          Need it sooner? Call us directly.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-4">
          <a
            href={phoneHref}
            className="rounded-full bg-primary px-8 py-3 text-[14px] font-bold text-white hover:bg-primary/90 transition-all shadow-lg"
          >
            {phoneDisplay}
          </a>
          <Link
            href="/"
            className="rounded-full border border-white/25 px-8 py-3 text-[14px] font-bold text-white hover:border-primary hover:text-primary transition-colors"
          >
            Back to Home
          </Link>
        </div>
      </div>
    </section>
  );
}
