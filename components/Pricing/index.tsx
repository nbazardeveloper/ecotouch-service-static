"use client";
import { useState } from "react";
import SectionTitle from "../Common/SectionTitle";
import pricingData from "./pricingData";
import ContactModal from "@/components/ContactModal/ContactModal";

const Pricing = () => {
 
  const [isModalOpen, setIsModalOpen] = useState(false);
const [selectedProgram, setSelectedProgram] = useState("");

  return (
    <section id="pricing" className="relative z-10 py-16 md:py-20 lg:py-28 bg-white">
      <div className="container">
        <SectionTitle
          title="Special Offers & Discounts"
          paragraph="Real savings, not fine print — up to 50% off. Pick the offer that fits and book in a couple clicks."
          center
        />

        <div className="grid grid-cols-1 gap-x-6 gap-y-10 md:grid-cols-2 lg:grid-cols-4">
          {pricingData.map((offer) => (
            <div
              key={offer.id}
              className={`group relative flex flex-col rounded-2xl bg-white p-10 transition-all duration-300 border-2 ${
                offer.isPopular
                  ? "border-primary shadow-lg scale-105 z-10"
                  : "border-stroke hover:border-primary"
              }`}
            >
              {/* Most Popular — удалён */}

              {/* Headline discount — the number is the hook, everything else is context */}
              <div className="mx-auto mb-5 flex h-20 w-20 flex-col items-center justify-center rounded-full bg-gradient-to-br from-primary to-primary/70 text-white shadow-lg">
                <span className="text-2xl font-extrabold leading-none">{offer.headlineDiscount}</span>
                {offer.headlineSuffix && (
                  <span className="text-[10px] font-bold tracking-wide leading-none mt-0.5">
                    {offer.headlineSuffix}
                  </span>
                )}
              </div>

              <div className="mb-8 text-center border-b border-stroke pb-8">
                <h3 className="mb-2 text-2xl font-bold text-black">
                  {offer.nickname}
                </h3>
                <p className="mb-5 text-sm font-semibold text-primary uppercase">
                  {offer.visits}
                </p>
                <p className="mt-4 text-xs italic text-body-color">
                  {offer.agreement}
                </p>
              </div>

              <ul className="mb-10 flex-grow space-y-4">
                {offer.features.map((feature, index) => (
                  <li key={index} className="flex items-start text-sm leading-tight text-body-color">
                    <span className="mr-3 mt-1 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-primary text-white text-[10px]">
                      ✓
                    </span>
                    {feature}
                  </li>
                ))}
              </ul>

              <button
               onClick={() => { setSelectedProgram(offer.nickname); setIsModalOpen(true); }}
                className={`w-full rounded-full py-4 px-6 text-sm font-bold transition duration-300 ${
                  offer.isPopular
                    ? "bg-primary text-white hover:bg-primary/90"
                    : "border-2 border-primary text-primary hover:bg-primary hover:text-white"
                }`}
              >
                Book Online Now
              </button>
            </div>
          ))}
        </div>
      </div>

      <ContactModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} loyaltyProgram={selectedProgram} />
    </section>
  );
};

export default Pricing;