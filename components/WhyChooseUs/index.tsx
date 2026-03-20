"use client";

import SectionTitle from "../Common/SectionTitle";
import SingleFeature from "../Features/SingleFeature";
import whyChooseUsData from "./whyChooseUsData";

const WhyChooseUs = () => {
  return (
    <section id="why-choose-us" className="py-16 md:py-20 lg:py-28 bg-white">
      <div className="container">
        <SectionTitle
          title="Why Customers Choose Us"
          paragraph="" // Оставляем пустым как на референсе
          center
          width="665px"
          mb="80px"
        />

        {/* Сетка преимуществ */}
        <div className="grid grid-cols-1 gap-x-8 gap-y-14 md:grid-cols-2 lg:grid-cols-3 mb-16">
          {whyChooseUsData.map((feature) => (
            <div key={feature.id} className="text-center flex flex-col items-center">
              <div className="mb-6 flex h-[70px] w-[70px] items-center justify-center rounded-full bg-primary bg-opacity-5 text-primary">
                {feature.icon}
              </div>
              <h3 className="mb-3 text-xl font-bold text-black sm:text-2xl">
                {feature.title}
              </h3>
              <p className="text-base font-medium leading-relaxed text-body-color">
                {feature.paragraph}
              </p>
            </div>
          ))}
        </div>
{/* CTA кнопка */}
        <div className="text-center">
          <button
            onClick={() => (window as any).openContactModal()}
            className="rounded-full bg-primary px-12 py-5 text-base font-bold text-white shadow-signUp transition duration-300 hover:bg-opacity-90"
          >
            Book Online Now
          </button>
        </div>
      
      </div>
    </section>
  );
};

export default WhyChooseUs;