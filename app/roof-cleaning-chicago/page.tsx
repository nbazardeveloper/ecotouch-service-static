import { Metadata } from "next";
import faqData, { FaqItem } from "@/app/faq/faqData";
import ServiceLandingPage from "@/components/ServiceLanding/ServiceLandingPage";
import { totalCityCount } from "@/app/window-cleaning-chicago/countiesData";

const ecoFaq = faqData.find((f) => f.category === "Eco-Friendly Cleaning");
const pricingFaq = faqData.find((f) => f.category === "Pricing & Discounts");

// Roof-specific Q&A — this page targets "roof cleaning" searches, where the
// site already ranks near the top locally but had no dedicated page.
const roofFaq: FaqItem[] = [
  {
    q: "What are the black streaks on my roof?",
    a: "Those dark streaks are usually algae (Gloeocapsa magma) feeding on the limestone filler in asphalt shingles. Left alone it spreads, holds moisture and can shorten the life of the roof. Moss and lichen are common on shaded, north-facing slopes too.",
  },
  {
    q: "Do you pressure wash roofs?",
    a: "No. High pressure can strip granules off shingles and void manufacturer warranties. We soft wash roofs: a low-pressure application of a cleaning solution that kills algae, moss and lichen at the root, then a gentle rinse.",
  },
  {
    q: "Is roof soft washing safe for my plants and gutters?",
    a: "Yes. We pre-wet and protect landscaping, use eco-safe solutions, and rinse surrounding plants and surfaces afterward. Gutters and downspouts are checked so runoff drains properly.",
  },
  {
    q: "How often does a roof need to be cleaned?",
    a: "For most Chicago-area homes, every 2–3 years keeps algae and moss under control. Roofs under heavy tree cover or on shaded slopes may need it sooner.",
  },
];

const faqItems = [...roofFaq, ...(ecoFaq?.items ?? []), ...(pricingFaq?.items ?? [])];

export const metadata: Metadata = {
  title: "Roof Cleaning Chicago | Soft Wash Moss & Algae Removal | EcoTouch",
  description:
    "Roof cleaning in Chicago and Cook, Will & McHenry counties. Low-pressure soft washing removes black streaks, algae, moss and lichen without damaging shingles. 15% off your first service.",
  alternates: { canonical: "https://ecotouchservice.com/roof-cleaning-chicago" },
  openGraph: {
    title: "Roof Cleaning Chicago | EcoTouch Service",
    description:
      "Soft wash roof cleaning across Cook, Will & McHenry counties. Removes black streaks, algae and moss safely. 15% off your first service.",
    url: "https://ecotouchservice.com/roof-cleaning-chicago",
    type: "website",
  },
};

export default function RoofCleaningChicagoPage() {
  return (
    <ServiceLandingPage
      serviceSlug="pressure-soft-washing"
      pageTitle="Roof Cleaning & Soft Washing in Chicago"
      heroSubtitle="Get rid of black streaks, algae, moss and lichen without damaging your shingles. Low-pressure soft washing for homes across Chicago and the surrounding suburbs."
      includedHeading="Roof Cleaning — Safe for Shingles, Tough on Algae"
      extraSection={{
        eyebrow: "Roof Soft Washing",
        heading: "How We Clean Roofs Without Damaging Them",
        paragraph:
          "Black streaks, green moss and crusty lichen aren't just dirt — they're living growth that holds moisture against your shingles and spreads every season. Pressure washing blasts off the protective granules, so we soft wash instead: a low-pressure treatment that kills the growth at the root, then a gentle rinse.",
        points: [
          "Black streaks and algae removed from asphalt shingles",
          "Moss and lichen treated at the root, not just scraped off",
          "Low pressure only — no stripped granules or lifted shingles",
          "Landscaping pre-wet, protected and rinsed afterward",
          "Gutters and downspouts checked so runoff drains properly",
          "Free estimate with the final price confirmed before work starts",
        ],
        ctaLabel: "Get a Free Roof Cleaning Quote",
      }}
      faqItems={faqItems}
      areaHeading={`Roof Cleaning Across ${totalCityCount}+ Communities`}
      faqHeading="Roof Cleaning — FAQ"
      leadServiceName="Roof Cleaning"
      source="roof-cleaning-chicago-landing"
      thankYouPath="/roof-cleaning-chicago/thank-you"
      stickyHeadline="15% OFF your first roof cleaning"
    />
  );
}
