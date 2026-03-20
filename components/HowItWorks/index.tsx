"use client";

import SectionTitle from "../Common/SectionTitle";
import { motion } from "framer-motion";

const steps = [
  {
    id: "01",
    title: "Request a Quote",
    description: "Fill out our quick online form or call us. We’ll provide a transparent, no-obligation estimate for your North Shore home.",
  },
  {
    id: "02",
    title: "Schedule Your Service",
    description: "Pick a date that works for you. Our professional team arrives on time with all the eco-friendly equipment needed.",
  },
  {
    id: "03",
    title: "Enjoy the Sparkle",
    description: "We perform a walk-through to ensure perfection. You enjoy a refreshed, clean exterior with our 2-week guarantee.",
  },
];

const HowItWorks = () => {
  return (
    <section className="relative z-10 py-16 md:py-20 lg:py-28 bg-gray-light/30">
      <div className="container">
        <SectionTitle
          title="How It Works"
          paragraph="Three simple steps to a cleaner, brighter home. No stress, no hidden fees, just professional results."
          center
          width="665px"
          mb="80px"
        />

        <div className="grid grid-cols-1 gap-12 md:grid-cols-3 mb-20">
          {steps.map((step, index) => (
            <motion.div
              key={step.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              viewport={{ once: true }}
              className="relative flex flex-col items-center text-center px-4"
            >
              {/* Номер этапа */}
              <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-white text-3xl font-bold text-primary shadow-one border border-stroke">
                {step.id}
              </div>

              {/* Линия-коннектор (только для десктопа) */}
              {index < steps.length - 1 && (
                <div className="hidden md:block absolute top-10 left-[65%] w-full h-[2px] bg-primary/20 -z-10" />
              )}

              <h3 className="mb-4 text-xl font-bold text-black sm:text-2xl">
                {step.title}
              </h3>
              <p className="text-base font-medium leading-relaxed text-body-color">
                {step.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Кнопка действия */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="flex justify-center"
        >
          <button
            onClick={() => (window as any).openContactModal()}
            className="rounded-full bg-primary px-12 py-5 text-base font-bold text-white shadow-signUp transition duration-300 hover:bg-opacity-90"
          >
            Book Online Now
          </button>
        </motion.div>
      </div>
    </section>
  );
};

export default HowItWorks;