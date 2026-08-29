import { Metadata } from "next";
import faqData from "@/app/faq/faqData";
import ServiceLandingPage from "@/components/ServiceLanding/ServiceLandingPage";

const gutterFaq = faqData.find((f) => f.category === "Gutter Services");
const pricingFaq = faqData.find((f) => f.category === "Pricing & Discounts");
const faqItems = [...(gutterFaq?.items ?? []), ...(pricingFaq?.items ?? [])];

export const metadata: Metadata = {
  title: "Gutter Cleaning Chicago | Cook, Will & McHenry County | EcoTouch",
  description:
    "Professional gutter cleaning and repair in Chicago and Cook, Will & McHenry counties. Protect your home from water damage, licensed & insured. 25% off your first service — free quote in 2 hours.",
  alternates: { canonical: "https://ecotouchservice.com/gutter-cleaning-chicago" },
  openGraph: {
    title: "Gutter Cleaning Chicago | EcoTouch Service",
    description:
      "Professional gutter cleaning and repair across Cook, Will & McHenry counties. 25% off your first service.",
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
      faqItems={faqItems}
      faqHeading="Gutter Services — FAQ"
      leadServiceName="Gutter Services"
      source="gutter-cleaning-chicago-landing"
      thankYouPath="/gutter-cleaning-chicago/thank-you"
    />
  );
}
