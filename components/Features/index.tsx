"use client";
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import ContactModal from "@/components/ContactModal/ContactModal";
import { featuresData, ServiceFeature } from "./featuresData";

/**
 * Features Component — no residential/commercial split
 * Cards flip to emerald on hover
 */

const SectionTitle = ({ title, paragraph, center, width }: any) => (
  <motion.div
    initial={{ opacity: 0, y: -20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    className={`mb-12 ${center ? "text-center mx-auto" : ""}`}
    style={{ maxWidth: width }}
  >
    <h2 className="mb-4 text-3xl font-bold text-black sm:text-4xl md:text-[45px]">
      {title}
    </h2>
    <p className="text-base font-medium leading-relaxed text-body-color md:text-lg">
      {paragraph}
    </p>
  </motion.div>
);

const SingleFeature = ({ feature }: { feature: ServiceFeature }) => (
  <motion.div
    layout
    initial={{ opacity: 0, scale: 0.9, y: 20 }}
    animate={{ opacity: 1, scale: 1, y: 0 }}
    exit={{ opacity: 0, scale: 0.9, y: 10 }}
    transition={{ duration: 0.4, ease: [0.4, 0, 0.2, 1] }}
    className="w-full h-full"
  >
    {/* 
      Hover effect: entire card transitions to emerald (#00674F = primary).
      Text and icon colours invert via group-hover utilities.
    */}
    <div className="group h-full rounded-xl bg-white p-8 shadow-one hover:shadow-two duration-300 text-center border border-stroke/50 flex flex-col hover:bg-primary transition-colors">

      {/* Icon wrapper — on hover: white bg tint + white icon */}
      <div className="mx-auto mb-8 flex h-[100px] w-[100px] items-center justify-center rounded-2xl bg-primary bg-opacity-10">
        {feature.icon}
      </div>

      {/* Title */}
      <h3 className="mb-4 text-xl font-bold text-black transition-colors duration-300 group-hover:text-white">
        {feature.title}
      </h3>

      {/* Paragraph */}
      <p className="text-base font-medium leading-relaxed text-body-color flex-grow transition-colors duration-300 group-hover:text-white group-hover:text-opacity-80">
        {feature.paragraph}
      </p>

      {/* CTA link */}
      <div className="mt-6">
        <span className="text-sm font-bold uppercase tracking-wider text-primary transition-colors duration-300 group-hover:text-white group-hover:text-opacity-90">
          Learn More →
        </span>
      </div>
    </div>
  </motion.div>
);

const Features = () => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const displayedItems = isExpanded ? featuresData : featuresData.slice(0, 6);
  const hasMore = featuresData.length > 6;

  return (
    <section id="features" className="py-16 md:py-20 lg:py-28 bg-[#F9FAFB] overflow-hidden">
      <div className="container">
        <SectionTitle
          title="Our Professional Services"
          paragraph="Expert exterior cleaning solutions for homes and businesses across the Chicago North Shore. Quality you can see, protection you can trust."
          center
          width="640px"
        />

        {/* Service cards grid */}
        <motion.div
          layout
          className="grid grid-cols-1 gap-x-8 gap-y-10 md:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {displayedItems.map((feature) => (
              <SingleFeature key={feature.id} feature={feature} />
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Show more / less toggle */}
        {hasMore && (
          <div className="mt-12 text-center">
            <button
              onClick={() => setIsExpanded(!isExpanded)}
              className="group inline-flex items-center text-base font-bold text-primary hover:text-black transition-colors duration-300"
            >
              <span>{isExpanded ? "Show Less" : "See All Services"}</span>
              <motion.span
                animate={{ rotate: isExpanded ? 180 : 0 }}
                className="ml-2"
              >
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 20 20"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M5 7.5L10 12.5L15 7.5" />
                </svg>
              </motion.span>
            </button>
          </div>
        )}

        {/* CTA block */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 text-center border-t border-stroke pt-16"
        >
          <h3 className="mb-6 text-2xl font-bold text-black">
            Ready to enhance your property's curb appeal?
          </h3>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setIsModalOpen(true)}
            className="rounded-full bg-primary px-12 py-5 text-base font-bold text-white shadow-signUp transition duration-300 hover:bg-opacity-90"
          >
            Get a Free Estimate
          </motion.button>
        </motion.div>
      </div>

      <ContactModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </section>
  );
};

export default Features;