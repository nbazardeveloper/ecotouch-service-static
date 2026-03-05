"use client";

import SectionTitle from "../Common/SectionTitle";
import SingleFeature from "../Features/SingleFeature";
import whyChooseUsData from "./whyChooseUsData";
import { motion } from "framer-motion";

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

        {/* Изображение команды/авто */}
        <motion.div
          variants={{
            hidden: { opacity: 0, y: 20 },
            visible: { opacity: 1, y: 0 },
          }}
          initial="hidden"
          whileInView="visible"
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="relative mx-auto max-w-[1000px] overflow-hidden rounded-xl shadow-three"
        >
          <img
            src="/images/why-choose-us/team-vans.jpg" // Замени на свой путь
            alt="EcoTouch Service Team"
            className="w-full h-auto object-cover"
          />
        </motion.div>
      </div>
    </section>
  );
};

export default WhyChooseUs;