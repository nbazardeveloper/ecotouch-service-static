import type { Metadata } from "next";
import GutterCleaningChicagoPage from "@/app/gutter-cleaning-chicago/page";

// Trap link for click-fraud review: this URL is never linked from the site or
// listed in the sitemap — it is only handed to one suspected person. proxy.ts
// logs every page load with its IP, and /admin/visits/ lists who opened this
// page next to how many Google Ads clicks came from the same IP. It shows the
// regular gutter cleaning landing page so it looks like an ordinary service page.
export const metadata: Metadata = {
  title: "Gutter Cleaning Chicago | EcoTouch Service",
  robots: { index: false, follow: false },
  alternates: { canonical: "https://ecotouchservice.com/gutter-cleaning-chicago" },
};

export default GutterCleaningChicagoPage;
