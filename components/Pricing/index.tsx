"use client";
import SectionTitle from "../Common/SectionTitle";
import pricingData from "./pricingData";

const Pricing = () => {
  return (
    <section id="pricing" className="relative z-10 py-16 md:py-20 lg:py-28 bg-white">
      <div className="container">
        <SectionTitle
          title="Service Plans"
          paragraph="Transparent pricing tailored to your home's needs."
          center
          width="665px"
          mb="80px"
        />

        <div className="grid grid-cols-1 gap-x-6 gap-y-10 md:grid-cols-2 lg:grid-cols-4">
          {pricingData.map((offer) => (
            <div
              key={offer.id}
              className={`group relative flex flex-col rounded-2xl bg-white p-10 transition-all duration-300 border-2 ${
                offer.isPopular 
                ? "border-primary shadow-lg scale-105 z-10" 
                : "border-transparent shadow-one hover:border-primary/50"
              } `}
            >
              {offer.isPopular && (
                <span className="absolute -top-4 left-1/2 -translate-x-1/2 rounded-full bg-primary px-4 py-1 text-xs font-bold text-white uppercase tracking-widest">
                  Most Popular
                </span>
              )}

              {/* Заголовок по центру */}
              <div className="mb-8 text-center border-b border-stroke pb-8 ">
                <h3 className="mb-2 text-2xl font-bold text-black ">
                  {offer.nickname}
                </h3>
                <p className="mb-5 text-sm font-semibold text-primary uppercase">
                  {offer.visits}
                </p>
                
                {/* Блок цены с серым фоном и полоской для первого плана */}
                {offer.id === 1 ? (
                  <div className="text-left bg-gray-100/70 p-4 border-l-4 border-primary rounded-r-lg space-y-2">
                    <p className="text-sm text-body-color font-medium">
                      1-Story Homes: <span className="text-black  font-bold text-base">from ${offer.price1Story}/mo</span>
                    </p>
                    <p className="text-sm text-body-color font-medium">
                      2-Story Homes: <span className="text-black  font-bold text-base">from ${offer.price2Story}/mo</span>
                    </p>
                  </div>
                ) : (
                  <div className="flex flex-col items-center">
                    <span className="text-4xl font-bold text-black ">
                      from ${offer.monthlyPrice}
                    </span>
                    <span className="text-sm font-medium text-body-color">/ month</span>
                  </div>
                )}
                
                <p className="mt-4 text-xs italic text-body-color">
                  {offer.agreement}
                </p>
              </div>

              {/* Список услуг */}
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

              <button className={`w-full rounded-full py-4 px-6 text-sm font-bold transition duration-300 ${
                offer.isPopular 
                ? "bg-primary text-white hover:bg-opacity-90" 
                : "border-2 border-primary text-primary hover:bg-primary hover:text-white"
              }`}>
                Book Online Now
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Pricing;