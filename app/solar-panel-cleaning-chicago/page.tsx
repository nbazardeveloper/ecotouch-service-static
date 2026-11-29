import { Metadata } from "next";
import faqData from "@/app/faq/faqData";
import ServiceLandingPage from "@/components/ServiceLanding/ServiceLandingPage";

const generalFaq = faqData.find((f) => f.category === "General");
const pricingFaq = faqData.find((f) => f.category === "Pricing & Discounts");
const faqItems = [...(generalFaq?.items ?? []), ...(pricingFaq?.items ?? [])];

export const metadata: Metadata = {
  title: "Solar Panel Cleaning Chicago | Cook, Will & McHenry County | EcoTouch",
  description:
    "Professional solar panel cleaning in Chicago and Cook, Will & McHenry counties. Increase efficiency by up to 30%, purified water, no chemicals. 15% off your first service.",
  alternates: { canonical: "https://ecotouchservice.com/solar-panel-cleaning-chicago" },
  openGraph: {
    title: "Solar Panel Cleaning Chicago | EcoTouch Service",
    description:
      "Professional solar panel cleaning across Cook, Will & McHenry counties. 15% off your first service.",
    url: "https://ecotouchservice.com/solar-panel-cleaning-chicago",
    type: "website",
  },
};

export default function SolarPanelCleaningChicagoPage() {
  return (
    <ServiceLandingPage
      serviceSlug="solar-panel-cleaning"
      pageTitle="Professional Solar Panel Cleaning services in Chicago"
      heroSubtitle="Dirty panels can lose up to 30% of output. Our purified water system removes dust, pollen, and bird droppings with no chemicals — for homes and businesses across Chicago and the surrounding suburbs."
      faqItems={faqItems}
      faqHeading="Solar Panel Cleaning — FAQ"
      leadServiceName="Solar Panel Cleaning"
      source="solar-panel-cleaning-chicago-landing"
      thankYouPath="/solar-panel-cleaning-chicago/thank-you"
    />
  );
}
