
import HowItWorks from "@/components/HowItWorks"
import Locations from "@/components/Locations";
import ScrollUp from "@/components/Common/ScrollUp";
import Contact from "@/components/Contact";
import Features from "@/components/Features";
import Hero from "@/components/Hero";
import Pricing from "@/components/Pricing";
import Testimonials from "@/components/Testimonials";
import WhyChooseUs from "@/components/WhyChooseUs";

import { Metadata } from "next";

export const metadata: Metadata = {
  title: "EcoTouchService - Professional Cleaning Services in Chicago",
  description: "EcoTouchService offers top-notch window cleaning, gutter cleaning, pressure washing, and more in Chicago. Our eco-friendly solutions ensure a spotless shine while caring for the environment. Contact us today for a free quote and experience the difference of our professional services.",
  icons: {
    icon: "/images/favicon.png",
  
  },
};

export default function Home() { 
  return (
    <>
      <ScrollUp />
      <Hero />
      <div id="services">
        <Features />
      </div>
      <WhyChooseUs />
      <HowItWorks />
      <div id="testimonials">
        <Testimonials />
      </div>
     <div id="pricing">
        <Pricing />
      </div>
      <div id="locations">
        <Locations />
      </div>
     <div id="contact">
        <Contact />
      </div>
    </>
  );
}
