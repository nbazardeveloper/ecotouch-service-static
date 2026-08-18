"use client";
import { useState } from "react";
import SectionTitle from "../Common/SectionTitle";
import pricingData from "./pricingData";
import ContactModal from "@/components/ContactModal/ContactModal";

// The first offer gets a bigger, featured card since it's the one most
// customers land on (matches the 25% off messaging used site-wide) — but
// all five offers stay visible below it, always. No badge claiming it's
// "most popular" (that's not something we actually track) and nothing
// gets hidden behind a toggle.
const PRIMARY_OFFER_ID = 1; // "First Impression Special"

const Pricing = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedProgram, setSelectedProgram] = useState("");

  const primaryOffer = pricingData.find((o) => o.id === PRIMARY_OFFER_ID) ?? pricingData[0];
  const otherOffers = pricingData.filter((o) => o.id !== primaryOffer.id);

  function openModalFor(nickname: string) {
    setSelectedProgram(nickname);
    setIsModalOpen(true);
  }

  return (
    <section id="pricing" className="relative z-10 py-16 md:py-20 lg:py-28 bg-white">
      <div className="container">
        <SectionTitle
          title="Special Offers & Discounts"
          paragraph="Real savings, not fine print — up to 50% off. Pick the offer that fits and book in a couple clicks."
          center
        />

        {/* ── Featured offer, front and center ── */}
        <div className="mx-auto max-w-[520px]">
          <div className="relative rounded-3xl border-2 border-primary bg-gradient-to-b from-primary/[0.06] to-transparent p-10 text-center shadow-lg">
            <div className="mx-auto mb-5 flex h-24 w-24 flex-col items-center justify-center rounded-full bg-gradient-to-br from-primary to-primary/70 text-white shadow-lg">
              <span className="text-3xl font-extrabold leading-none">{primaryOffer.headlineDiscount}</span>
              {primaryOffer.headlineSuffix && (
                <span className="text-[11px] font-bold tracking-wide leading-none mt-0.5">
                  {primaryOffer.headlineSuffix}
                </span>
              )}
            </div>

            <h3 className="mb-2 text-2xl font-bold text-black">{primaryOffer.nickname}</h3>
            <p className="mb-6 text-sm font-semibold text-primary uppercase">{primaryOffer.visits}</p>

            <ul className="mb-8 space-y-3 text-left max-w-[340px] mx-auto">
              {primaryOffer.features.map((feature, index) => (
                <li key={index} className="flex items-start text-sm leading-tight text-body-color">
                  <span className="mr-3 mt-1 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-primary text-white text-[10px]">
                    ✓
                  </span>
                  {feature}
                </li>
              ))}
            </ul>

            <button
              onClick={() => openModalFor(primaryOffer.nickname)}
              className="w-full rounded-full bg-primary py-4 px-6 text-sm font-bold text-white shadow-lg transition duration-300 hover:bg-primary/90"
            >
              Book Online Now
            </button>
          </div>
        </div>

        {/* ── The other 4 offers — always visible, never hidden ── */}
        <div className="mt-10 grid grid-cols-1 gap-x-6 gap-y-10 md:grid-cols-2 lg:grid-cols-4">
          {otherOffers.map((offer) => (
            <div
              key={offer.id}
              className="group relative flex flex-col rounded-2xl bg-white p-8 border-2 border-stroke hover:border-primary transition-all duration-300"
            >
              <div className="mx-auto mb-5 flex h-16 w-16 flex-col items-center justify-center rounded-full bg-gradient-to-br from-primary to-primary/70 text-white shadow-lg">
                <span className="text-xl font-extrabold leading-none">{offer.headlineDiscount}</span>
                {offer.headlineSuffix && (
                  <span className="text-[9px] font-bold tracking-wide leading-none mt-0.5">
                    {offer.headlineSuffix}
                  </span>
                )}
              </div>

              <div className="mb-6 text-center border-b border-stroke pb-6">
                <h3 className="mb-2 text-lg font-bold text-black">{offer.nickname}</h3>
                <p className="text-xs font-semibold text-primary uppercase">{offer.visits}</p>
              </div>

              <ul className="mb-8 flex-grow space-y-3">
                {offer.features.map((feature, index) => (
                  <li key={index} className="flex items-start text-xs leading-tight text-body-color">
                    <span className="mr-2 mt-0.5 flex h-3.5 w-3.5 shrink-0 items-center justify-center rounded-full bg-primary text-white text-[9px]">
                      ✓
                    </span>
                    {feature}
                  </li>
                ))}
              </ul>

              <button
                onClick={() => openModalFor(offer.nickname)}
                className="w-full rounded-full border-2 border-primary py-3 px-6 text-xs font-bold text-primary transition duration-300 hover:bg-primary hover:text-white"
              >
                Book Online Now
              </button>
            </div>
          ))}
        </div>
      </div>

      <ContactModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        loyaltyProgram={selectedProgram}
        service="Pricing Offer"
        source="pricing-section"
      />
    </section>
  );
};

export default Pricing;
