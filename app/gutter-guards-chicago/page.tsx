import { Metadata } from "next";
import faqData, { FaqItem } from "@/app/faq/faqData";
import ServiceLandingPage from "@/components/ServiceLanding/ServiceLandingPage";

const gutterFaq = faqData.find((f) => f.category === "Gutter Services");
const pricingFaq = faqData.find((f) => f.category === "Pricing & Discounts");

// Page-specific gutter repair Q&A — matches the "gutter repair" Google Ads
// keyword that points at this landing page.
const gutterRepairFaq: FaqItem[] = [
  {
    q: "Do you offer gutter repair in Chicago?",
    a: "Yes. We repair leaking seams and joints, sagging or pulled-away gutters, loose hangers, damaged sections, and clogged or disconnected downspouts across Chicago and Cook, Will & McHenry counties.",
  },
  {
    q: "Should I repair my gutters or replace them?",
    a: "If the damage is limited to a few leaking joints, loose hangers, or a short damaged section, a repair is usually enough. If gutters are rusted through, badly bent along long runs, or keep failing, new seamless gutters are often the better long-term value. We'll inspect and give you an honest recommendation for free.",
  },
  {
    q: "Can you add gutter guards after a gutter repair?",
    a: "Yes. Many customers combine gutter repair with gutter guard installation in one visit — we fix the leaks and sagging first, then install guards so debris doesn't clog the repaired system.",
  },
];

const faqItems = [...gutterRepairFaq, ...(gutterFaq?.items ?? []), ...(pricingFaq?.items ?? [])];

export const metadata: Metadata = {
  title: "Gutter Repair & Gutter Guards Chicago | Cook, Will & McHenry County | EcoTouch",
  description:
    "Gutter repair and gutter guard installation in Chicago and Cook, Will & McHenry counties. We fix leaks, sagging and damaged gutters. Licensed & insured. 25% off your first service.",
  alternates: { canonical: "https://ecotouchservice.com/gutter-guards-chicago" },
  openGraph: {
    title: "Gutter Repair & Gutter Guards in Chicago | EcoTouch Service",
    description:
      "Gutter repair and gutter guards installation across Cook, Will & McHenry counties. 25% off your first service.",
    url: "https://ecotouchservice.com/gutter-guards-chicago",
    type: "website",
  },
};

export default function GutterGuardsChicagoPage() {
  return (
    <ServiceLandingPage
      serviceSlug="gutter-guards-installation"
      pageTitle="Gutter Repair & Gutter Guards Installation in Chicago"
      heroSubtitle="Fast gutter repair for leaks, sagging and damaged sections, plus seamless gutters and gutter guards that keep debris out for good. Serving homes across Chicago and the surrounding suburbs."
      includedHeading="Gutter Repair & Gutter Guards — Done Right, Every Time"
      extraSection={{
        eyebrow: "Gutter Repair",
        heading: "Gutter Repair in Chicago",
        paragraph:
          "Leaking, sagging or overflowing gutters send water straight to your foundation, siding and landscaping. Our crew finds the cause and fixes it — usually in a single visit — so your gutters drain the way they should.",
        points: [
          "Leaking seams, joints and end caps resealed",
          "Sagging or pulled-away gutters re-hung and re-pitched",
          "Loose or broken hangers and brackets replaced",
          "Damaged or rusted gutter sections replaced",
          "Clogged and disconnected downspouts repaired",
          "Free inspection and honest repair-vs-replace advice",
        ],
        ctaLabel: "Get a Free Gutter Repair Quote",
      }}
      faqItems={faqItems}
      faqHeading="Gutter Repair & Gutter Guards — FAQ"
      leadServiceName="Gutter Guards Installation"
      source="gutter-guards-chicago-landing"
      thankYouPath="/gutter-guards-chicago/thank-you"
      stickyHeadline="25% OFF gutter repair & gutter guards"
    />
  );
}
