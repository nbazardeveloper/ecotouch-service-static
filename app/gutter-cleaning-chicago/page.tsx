import { Metadata } from "next";
import faqData, { FaqItem } from "@/app/faq/faqData";
import ServiceLandingPage from "@/components/ServiceLanding/ServiceLandingPage";

const gutterFaq = faqData.find((f) => f.category === "Gutter Services");
const pricingFaq = faqData.find((f) => f.category === "Pricing & Discounts");

// Covers the other keywords in the "Gutter Cleaning" ad group (gutter
// maintenance, gutter cleaning contractors, window and gutter cleaning).
const maintenanceFaq: FaqItem[] = [
  {
    q: "Do you offer ongoing gutter maintenance?",
    a: "Yes. We can put your home on a seasonal gutter maintenance schedule (typically late spring and late fall) so cleanings happen automatically. Home Care Club members save 15–20% with an annual plan.",
  },
  {
    q: "Can you clean my windows and gutters in the same visit?",
    a: "Yes. Window and gutter cleaning is one of our most common combinations — one crew, one visit, and the debris from the gutters is cleaned up before the windows are washed.",
  },
  {
    q: "Are you licensed and insured gutter cleaning contractors?",
    a: "Yes. EcoTouch Service is licensed and insured, and our crew uses proper ladders and safety equipment for multi-story homes.",
  },
];

const faqItems = [...maintenanceFaq, ...(gutterFaq?.items ?? []), ...(pricingFaq?.items ?? [])];

export const metadata: Metadata = {
  title: "Gutter Cleaning Chicago | Cook, Will & McHenry County | EcoTouch",
  description:
    "Professional gutter cleaning and repair in Chicago and Cook, Will & McHenry counties. Protect your home from water damage, licensed & insured. 15% off your first service — free quote in 2 hours.",
  alternates: { canonical: "https://ecotouchservice.com/gutter-cleaning-chicago" },
  openGraph: {
    title: "Gutter Cleaning Chicago | EcoTouch Service",
    description:
      "Professional gutter cleaning and repair across Cook, Will & McHenry counties. 15% off your first service.",
    url: "https://ecotouchservice.com/gutter-cleaning-chicago",
    type: "website",
  },
};

export default function GutterCleaningChicagoPage() {
  return (
    <ServiceLandingPage
      serviceSlug="gutter-services"
      pageTitle="Professional Gutter Cleaning services in Chicago"
      heroSubtitle="Complete gutter and downspout cleaning that protects your roof, siding, and foundation from water damage. Serving homes and businesses across Chicago and the surrounding suburbs."
      extraSection={{
        eyebrow: "Gutter Maintenance",
        heading: "Gutter Maintenance & Window + Gutter Cleaning",
        paragraph:
          "Gutters stay clear when they're cleaned on a schedule, not just when they overflow. We can set up seasonal gutter maintenance for your home and clean your windows in the same visit.",
        points: [
          "Seasonal maintenance in late spring and late fall",
          "Downspouts flushed and checked for blockages every visit",
          "Sagging, leaks and loose hangers spotted early",
          "Window and gutter cleaning together in one visit",
          "Home Care Club members save 15–20% with an annual plan",
          "Licensed & insured gutter cleaning contractors",
        ],
        ctaLabel: "Get a Free Gutter Maintenance Quote",
      }}
      faqItems={faqItems}
      faqHeading="Gutter Services — FAQ"
      leadServiceName="Gutter Services"
      source="gutter-cleaning-chicago-landing"
      thankYouPath="/gutter-cleaning-chicago/thank-you"
    />
  );
}
