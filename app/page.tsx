
import HowItWorks from "@/components/HowItWorks"
import Locations from "@/components/Locations";
import ProjectsMap from "@/components/ProjectsMap";
import ScrollUp from "@/components/Common/ScrollUp";
import Contact from "@/components/Contact";
import Features from "@/components/Features";
import Gallery from "@/components/Gallery";
import Hero from "@/components/Hero";
import HeroStatsBar from "@/components/Common/HeroStatsBar";
import Pricing from "@/components/Pricing";
import Testimonials from "@/components/Testimonials";
import WhyChooseUs from "@/components/WhyChooseUs";
import HomeFaq from "@/components/Faq/HomeFaq";
import StickyQuoteCTA from "@/components/LeadForm/StickyQuoteCTA";

import { Metadata } from "next";

export const metadata: Metadata = {
  title: "EcoTouch Service | Exterior Cleaning Chicago & Surrounding Suburbs",
  description: "Professional eco-friendly exterior cleaning in Chicago & surrounding suburbs. Window cleaning, gutter services, pressure washing & more. Licensed & insured. Free quote!",
  keywords: "window cleaning Chicago, gutter cleaning Chicago, pressure washing Chicago, exterior cleaning Chicago suburbs",
  alternates: {
    canonical: "https://ecotouchservice.com",
  },
  robots: { index: true, follow: true },
  icons: { icon: "/images/favicon.ico" },
};


export default function Home() { 
  return (
    <>
      <ScrollUp />
      <Hero />
      <HeroStatsBar />
      <div id="services">
        <Features />
      </div>
      <WhyChooseUs />
      <Gallery limit={6} showViewAllLink />
      <HowItWorks />
      <Testimonials />
      <Pricing />
      <HomeFaq />
      <div id="locations">
        <Locations />
      </div>
      <ProjectsMap />
      <Contact />
      <StickyQuoteCTA
        headline="25% OFF your first service"
        hideTargetId="contact"
        ctaAction="modal"
      />
    </>
  );
}
