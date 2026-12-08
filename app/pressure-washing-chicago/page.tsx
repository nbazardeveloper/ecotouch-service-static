import { Metadata } from "next";
import faqData from "@/app/faq/faqData";
import ServiceLandingPage from "@/components/ServiceLanding/ServiceLandingPage";

const generalFaq = faqData.find((f) => f.category === "General");
const ecoFaq = faqData.find((f) => f.category === "Eco-Friendly Cleaning");
const pricingFaq = faqData.find((f) => f.category === "Pricing & Discounts");
const faqItems = [
  ...(ecoFaq?.items ?? []),
  ...(generalFaq?.items ?? []),
  ...(pricingFaq?.items ?? []),
];

export const metadata: Metadata = {
  title: "Pressure Washing Chicago | Cook, Will & McHenry County | EcoTouch",
  description:
    "Professional pressure washing, power washing and house washing in Chicago and Cook, Will & McHenry counties. Driveways, siding, roofs, decks. Licensed & insured. 15% off your first service.",
  alternates: { canonical: "https://ecotouchservice.com/pressure-washing-chicago" },
  openGraph: {
    title: "Pressure Washing Chicago | EcoTouch Service",
    description:
      "Professional pressure & soft washing across Cook, Will & McHenry counties. 15% off your first service.",
    url: "https://ecotouchservice.com/pressure-washing-chicago",
    type: "website",
  },
};

export default function PressureWashingChicagoPage() {
  return (
    <ServiceLandingPage
      serviceSlug="pressure-soft-washing"
      pageTitle="Professional Pressure Washing, Power Washing & House Washing in Chicago"
      heroSubtitle="Restore the clean, fresh appearance of your driveway, siding, deck, and roof. Eco-friendly power washing, house washing and soft washing for homes and businesses across Chicago and the surrounding suburbs."
      faqItems={faqItems}
      faqHeading="Pressure & Soft Washing — FAQ"
      leadServiceName="Pressure & Soft Washing"
      source="pressure-washing-chicago-landing"
      thankYouPath="/pressure-washing-chicago/thank-you"
    />
  );
}
