import type { Metadata } from "next";
import Link from "next/link";

// Trap link for click-fraud review: this URL is never linked from the site or
// listed in the sitemap — it is only handed to one suspected person. proxy.ts
// logs every page load with its IP, and /admin/visits/ lists who opened this
// page next to how many Google Ads clicks came from the same IP.
export const metadata: Metadata = {
  title: "Your Personal Offer | EcoTouch Service",
  robots: { index: false, follow: false },
};

export default function PersonalOfferPage() {
  return (
    <section className="container mx-auto flex min-h-[70vh] flex-col items-center justify-center px-4 pt-[220px] pb-20 text-center">
      <h1 className="mb-4 text-3xl font-bold sm:text-4xl">Thanks for checking us out!</h1>
      <p className="mb-8 max-w-xl text-lg text-body-color">
        Window, gutter and exterior cleaning across Chicago and the suburbs. Tell us about your home and we&apos;ll
        send you a free quote.
      </p>
      <Link
        href="/#pricing"
        className="rounded-full bg-primary px-8 py-3.5 font-bold text-white transition-all hover:bg-primary/90"
      >
        Get My Free Quote →
      </Link>
    </section>
  );
}
