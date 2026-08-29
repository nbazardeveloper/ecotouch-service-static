import { Metadata } from "next";
import faqData from "@/app/faq/faqData";
import ServiceLandingPage from "@/components/ServiceLanding/ServiceLandingPage";

const generalFaq = faqData.find((f) => f.category === "General");
const pricingFaq = faqData.find((f) => f.category === "Pricing & Discounts");
const faqItems = [...(generalFaq?.items ?? []), ...(pricingFaq?.items ?? [])];

export const metadata: Metadata = {
  title: "Holiday Lighting Installation Chicago | Cook, Will & McHenry County | EcoTouch",
  description:
    "Professional holiday and permanent lighting installation in Chicago and Cook, Will & McHenry counties. Custom design, install, and takedown, licensed & insured. 25% off your first service.",
  alternates: { canonical: "https://ecotouchservice.com/holiday-lighting-chicago" },
  openGraph: {
    title: "Holiday Lighting Installation Chicago | EcoTouch Service",
    description:
      "Professional holiday & permanent lighting installation across Cook, Will & McHenry counties. 25% off your first service.",
    url: "https://ecotouchservice.com/holiday-lighting-chicago",
    type: "website",
  },
};

export default function HolidayLightingChicagoPage() {
  return (
    <ServiceLandingPage
      serviceSlug="holiday-lighting"
      pageTitle="Holiday & Permanent Lighting Installation services in Chicago"
      heroSubtitle="Custom-designed lighting, professionally installed and taken down — from classic roofline holiday displays to app-controlled permanent lighting, for homes across Chicago and the surrounding suburbs."
      faqItems={faqItems}
      faqHeading="Holiday & Permanent Lighting — FAQ"
      leadServiceName="Holiday & Permanent Lighting"
      source="holiday-lighting-chicago-landing"
      thankYouPath="/holiday-lighting-chicago/thank-you"
    />
  );
}
