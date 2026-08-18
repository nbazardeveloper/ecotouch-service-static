"use client";
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import ContactModal from "@/components/ContactModal/ContactModal";
import { featuresData, ServiceFeature } from "./featuresData";
import SingleFeature from "./SingleFeature";

/**
 * Features Component — cards link to individual service pages via path in featuresData
 */

const SectionTitle = ({ title, paragraph, center }: any) => (
  <motion.div
    initial={{ opacity: 0, y: -20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    className={`mb-12 max-w-[640px] ${center ? "text-center mx-auto" : ""}`}
  >
    <h2 className="mb-4 text-3xl font-bold text-black sm:text-4xl md:text-[45px]">
      {title}
    </h2>
    <p className="text-base font-medium leading-relaxed text-body-color md:text-lg">
      {paragraph}
    </p>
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
          paragraph="Expert exterior cleaning solutions for homes and businesses across Chicago and the surrounding suburbs. Quality you can see, protection you can trust."
          center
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
            className="rounded-full bg-primary px-12 py-5 text-base font-bold text-white shadow-signUp transition duration-300 hover:bg-primary/90"
          >
            Get a Free Estimate
          </motion.button>
        </motion.div>
      </div>

      <ContactModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        service="Free Estimate"
        source="homepage-services-cta"
      />
    </section>
  );
};

export default Features;