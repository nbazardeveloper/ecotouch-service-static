import { Metadata } from "next";
import faqData from "@/app/faq/faqData";
import blogData from "@/app/blog/blogData";
import citiesData from "@/app/window-cleaning/citiesData";
import ServiceLandingPage from "@/components/ServiceLanding/ServiceLandingPage";

// Cities that have their own dedicated /window-cleaning/[city] page (the
// pilot batch) get linked directly instead of showing as a plain tag —
// stronger internal linking for the pages we actually want to rank.
const pilotCitySlugs = new Map(citiesData.map((c) => [c.name, c.slug]));

const windowFaq = faqData.find((f) => f.category === "Window Cleaning");
const relatedPost = blogData.find((p) => p.relatedServiceSlug === "window-cleaning");
const pricingFaq = faqData.find((f) => f.category === "Pricing & Discounts");
const faqItems = [...(windowFaq?.items ?? []), ...(pricingFaq?.items ?? [])];

export const metadata: Metadata = {
  title: "Residential Window Cleaning Chicago | Cook, Will & McHenry County | EcoTouch",
  description:
    "Professional residential window cleaning in Chicago and Cook, Will & McHenry counties. Streak-free results, eco-friendly products, licensed & insured. 25% off your first service — free quote in 2 hours.",
  alternates: { canonical: "https://ecotouchservice.com/window-cleaning-chicago" },
  openGraph: {
    title: "Residential Window Cleaning Chicago | EcoTouch Service",
    description:
      "Streak-free residential window cleaning across Cook, Will & McHenry counties. 25% off your first service.",
    url: "https://ecotouchservice.com/window-cleaning-chicago",
    type: "website",
  },
};

// Dedicated hero background for this landing page — distinct from the
// shared servicesData.heroImage used on /services/window-cleaning, so
// changing one doesn't affect the other.
const HERO_IMAGE = "/images/hero/landing-windows.webp";

export default function WindowCleaningChicagoPage() {
  return (
    <ServiceLandingPage
      serviceSlug="window-cleaning"
      pageTitle="Professional Residential Window Cleaning Services in Chicago"
      heroSubtitle="Streak-free results with professional equipment and purified water systems. Serving residential homes and commercial businesses across Chicago and the surrounding suburbs."
      heroImage={HERO_IMAGE}
      includedHeading="Residential Window Cleaning in Chicago — Done Right, Every Time"
      relatedPost={relatedPost}
      faqItems={faqItems}
      faqHeading="Window Cleaning — FAQ"
      leadServiceName="Window Cleaning"
      source="window-cleaning-chicago-landing"
      thankYouPath="/window-cleaning-chicago/thank-you"
      resolveCityHref={(city) => {
        const slug = pilotCitySlugs.get(city);
        return slug ? `/window-cleaning/${slug}` : undefined;
      }}
      commercialSection={{
        heading: "Commercial Window Cleaning in Chicago",
        paragraph:
          "From single storefronts to multi-tenant office buildings, EcoTouch keeps your business making a great first impression. Our licensed, insured crews work around your hours — early mornings, evenings, or weekends — so cleaning never disrupts customers or staff.",
        points: [
          "Storefronts, retail, and office buildings",
          "Property management & multi-tenant accounts",
          "High-rise and ladder-accessible windows",
          "Flexible scheduling around business hours",
          "Licensed, insured & background-checked crews",
          "Recurring maintenance plans available",
        ],
        ctaLabel: "Request a Commercial Quote",
        image: "/images/hero/landing-windows-cleaning.webp",
        imageAlt: "EcoTouch technician safely cleaning upper-floor windows on a multi-story Chicago building",
      }}
    />
  );
}
