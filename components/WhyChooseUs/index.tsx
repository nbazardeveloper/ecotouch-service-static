"use client";

import Image from "next/image";
import SectionTitle from "../Common/SectionTitle";
import whyChooseUsData from "./whyChooseUsData";
import { openContactModal } from "@/lib/contactModal";

const WhyChooseUs = () => {
  return (
    <section id="why-choose-us" className="py-16 md:py-20 lg:py-28 bg-white">
      <div className="container">
        <SectionTitle
          title="Why Customers Choose Us"
          paragraph="" // Оставляем пустым как на референсе
          center
        />

        <div className="flex flex-col lg:flex-row gap-12 lg:gap-16 items-center">

          {/* Фото — отдельная карточка сбоку */}
          <div className="w-full lg:w-[540px] shrink-0">
            <div className="relative aspect-[4/5] lg:aspect-[3/4] overflow-hidden rounded-3xl shadow-one">
              <Image
                src="/images/hero/whyUs.webp"
                alt="Beautifully maintained home exterior"
                fill
                className="object-cover"
              />
            </div>
          </div>

          {/* Преимущества */}
          <div className="flex-1 w-full">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-x-8 gap-y-10 lg:gap-y-0 mb-12">
              {whyChooseUsData.map((feature, i) => (
                <div
                  key={feature.id}
                  className={`text-left flex flex-col items-start lg:flex-row lg:items-start lg:gap-6 lg:py-7 ${
                    i > 0 ? "lg:border-t lg:border-stroke" : ""
                  }`}
                >
                  <div className="mb-5 lg:mb-0 flex h-[60px] w-[60px] shrink-0 items-center justify-center rounded-full bg-primary/5 text-primary">
                    {feature.icon}
                  </div>
                  <div>
                    <h3 className="mb-2 text-lg font-bold text-black sm:text-xl">
                      {feature.title}
                    </h3>
                    <p className="text-sm font-medium leading-relaxed text-body-color max-w-[440px]">
                      {feature.paragraph}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* CTA кнопка */}
            <div className="text-center lg:text-left">
              <button
                onClick={openContactModal}
                className="rounded-full bg-primary px-12 py-5 text-base font-bold text-white shadow-signUp transition duration-300 hover:bg-primary/90"
              >
                Book Online Now
              </button>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;