import { Metadata } from "next";
import faqData, { FaqItem } from "@/app/faq/faqData";
import ServiceLandingPage from "@/components/ServiceLanding/ServiceLandingPage";
import { totalCityCount } from "@/app/window-cleaning-chicago/countiesData";

const pricingFaq = faqData.find((f) => f.category === "Pricing & Discounts");

// Dedicated landing for the "Gutter Installation" Google Ads ad group
// (gutter installation, seamless gutters, gutter replacement) — those
// keywords previously landed on the gutter repair & guards page.
const installationFaq: FaqItem[] = [
  {
    q: "What are seamless gutters?",
    a: "Seamless gutters are formed from a single continuous piece of metal for each run of your roofline, fabricated on-site to the exact length. With no joints along the run, there are far fewer places for leaks to start than with sectional gutters.",
  },
  {
    q: "When should gutters be replaced instead of repaired?",
    a: "If the damage is limited to a few leaking joints or a short damaged section, a repair is usually enough. Gutters that are rusted through, sagging along long runs, pulling away from the fascia, or leaking in many places are usually better replaced. We'll inspect and give you an honest recommendation for free.",
  },
  {
    q: "What gutter materials do you install?",
    a: "We install seamless aluminum gutters, the most popular choice for Chicago-area homes, and copper gutters for homes that want a premium look that ages to a natural patina.",
  },
  {
    q: "Do you remove the old gutters?",
    a: "Yes. When we replace gutters, we take down the old gutters and downspouts and check the fascia behind them before the new system goes up.",
  },
  {
    q: "Is there a warranty on gutter installation?",
    a: "Yes. Our gutter installations come with a 10-year workmanship warranty.",
  },
  {
    q: "Can you add gutter guards to new gutters?",
    a: "Yes. Many customers add gutter guards at the same time as a new installation, so the new system stays clear of leaves and debris from day one.",
  },
];

const faqItems = [...installationFaq, ...(pricingFaq?.items ?? [])];

export const metadata: Metadata = {
  title: "Gutter Installation Chicago | Seamless Gutters & Replacement | EcoTouch",
  description:
    "Seamless gutter installation and gutter replacement in Chicago and Cook, Will & McHenry counties. Aluminum and copper, custom-fabricated on-site, 10-year workmanship warranty. 15% off your first service.",
  alternates: { canonical: "https://ecotouchservice.com/gutter-installation-chicago" },
  openGraph: {
    title: "Gutter Installation & Replacement in Chicago | EcoTouch Service",
    description:
      "Seamless aluminum and copper gutters, custom-fabricated on-site. 10-year workmanship warranty. 15% off your first service.",
    url: "https://ecotouchservice.com/gutter-installation-chicago",
    type: "website",
  },
};

export default function GutterInstallationChicagoPage() {
  return (
    <ServiceLandingPage
      serviceSlug="gutter-guards-installation"
      pageTitle="Seamless Gutter Installation & Replacement in Chicago"
      heroSubtitle="New seamless aluminum and copper gutters, custom-fabricated on-site for a perfect fit, with proper slope and downspout placement. Replacing old, leaking gutters across Chicago and the surrounding suburbs."
      includedHeading="Gutter Installation — Built to Fit Your Home"
      extraSection={{
        eyebrow: "Gutter Replacement",
        heading: "Replacing Old or Failing Gutters",
        paragraph:
          "Rusted, sagging or constantly leaking gutters send water into your foundation, siding and landscaping. We remove the old system, check the fascia behind it, and install new seamless gutters sized and pitched to drain the way they should.",
        points: [
          "Old gutters and downspouts removed",
          "Seamless runs fabricated on-site to the exact length",
          "Aluminum or copper to match your home",
          "Correct slope so water reaches the downspouts",
          "Downspouts placed to route water away from the foundation",
          "10-year workmanship warranty",
        ],
        ctaLabel: "Get a Free Gutter Installation Quote",
      }}
      faqItems={faqItems}
      areaHeading={`Gutter Installation Across ${totalCityCount}+ Communities`}
      faqHeading="Gutter Installation — FAQ"
      leadServiceName="Gutter Installation"
      source="gutter-installation-chicago-landing"
      thankYouPath="/gutter-installation-chicago/thank-you"
      stickyHeadline="15% OFF new gutter installation"
    />
  );
}
