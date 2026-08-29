import { Metadata } from "next";
import faqData from "@/app/faq/faqData";
import ServiceLandingPage from "@/components/ServiceLanding/ServiceLandingPage";

const generalFaq = faqData.find((f) => f.category === "General");
const pricingFaq = faqData.find((f) => f.category === "Pricing & Discounts");
const faqItems = [...(generalFaq?.items ?? []), ...(pricingFaq?.items ?? [])];

export const metadata: Metadata = {
  title: "Deck & Fence Staining Chicago | Cook, Will & McHenry County | EcoTouch",
  description:
    "Professional deck and fence repair, staining, and sealing in Chicago and Cook, Will & McHenry counties. Restore your outdoor spaces, licensed & insured. 25% off your first service.",
  alternates: { canonical: "https://ecotouchservice.com/deck-staining-chicago" },
  openGraph: {
    title: "Deck & Fence Staining Chicago | EcoTouch Service",
    description:
      "Professional deck and fence maintenance across Cook, Will & McHenry counties. 25% off your first service.",
    url: "https://ecotouchservice.com/deck-staining-chicago",
    type: "website",
  },
};

export default function DeckStainingChicagoPage() {
  return (
    <ServiceLandingPage
      serviceSlug="deck-fence-maintenance"
      pageTitle="Deck & Fence Staining and Repair services in Chicago"
      heroSubtitle="Restore the beauty of your deck and fence while protecting the wood from long-term damage. Staining, sealing, and repair for homes across Chicago and the surrounding suburbs."
      faqItems={faqItems}
      faqHeading="Deck & Fence Maintenance — FAQ"
      leadServiceName="Deck & Fence Maintenance"
      source="deck-staining-chicago-landing"
      thankYouPath="/deck-staining-chicago/thank-you"
    />
  );
}
