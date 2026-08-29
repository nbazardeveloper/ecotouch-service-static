import { Metadata } from "next";
import faqData from "@/app/faq/faqData";
import ServiceLandingPage from "@/components/ServiceLanding/ServiceLandingPage";

const gutterFaq = faqData.find((f) => f.category === "Gutter Services");
const pricingFaq = faqData.find((f) => f.category === "Pricing & Discounts");
const faqItems = [...(gutterFaq?.items ?? []), ...(pricingFaq?.items ?? [])];

export const metadata: Metadata = {
  title: "Gutter Guards Installation Chicago | Cook, Will & McHenry County | EcoTouch",
  description:
    "Professional seamless gutter and gutter guard installation in Chicago and Cook, Will & McHenry counties. Custom-fabricated, licensed & insured. 25% off your first service.",
  alternates: { canonical: "https://ecotouchservice.com/gutter-guards-chicago" },
  openGraph: {
    title: "Gutter Guards Installation Chicago | EcoTouch Service",
    description:
      "Professional gutter guards installation across Cook, Will & McHenry counties. 25% off your first service.",
    url: "https://ecotouchservice.com/gutter-guards-chicago",
    type: "website",
  },
};

export default function GutterGuardsChicagoPage() {
  return (
    <ServiceLandingPage
      serviceSlug="gutter-guards-installation"
      pageTitle="Gutter Guards Installation services in Chicago"
      heroSubtitle="Seamless aluminum and copper gutters, custom-fabricated on-site, with gutter guard options that keep debris out for good. Serving homes across Chicago and the surrounding suburbs."
      faqItems={faqItems}
      faqHeading="Gutter Guards — FAQ"
      leadServiceName="Gutter Guards Installation"
      source="gutter-guards-chicago-landing"
      thankYouPath="/gutter-guards-chicago/thank-you"
    />
  );
}
