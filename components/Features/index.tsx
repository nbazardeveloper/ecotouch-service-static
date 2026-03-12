"use client";
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import ContactModal from "@/components/ContactModal/ContactModal";
import { featuresData, ServiceFeature } from "./featuresData"; 

/**
 * Features Component with Framer Motion Animations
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
    layout // Обеспечивает плавное перемещение карточки на новое место в сетке
    initial={{ opacity: 0, scale: 0.9, y: 20 }}
    animate={{ opacity: 1, scale: 1, y: 0 }}
    exit={{ opacity: 0, scale: 0.9, y: 10 }}
    transition={{ 
      duration: 0.4, 
      ease: [0.4, 0, 0.2, 1] // Custom cubic-bezier для плавности
    }}
    className="w-full h-full"
  >
    <div className="group h-full rounded-xl bg-white p-8 shadow-one hover:shadow-two duration-300 text-center border border-stroke/50 flex flex-col">
      <div className="mx-auto mb-8 flex h-[70px] w-[70px] items-center justify-center rounded-2xl bg-primary bg-opacity-10 text-primary transition-all duration-300 group-hover:bg-primary group-hover:text-white">
        {feature.icon}
      </div>
      <h3 className="mb-4 text-xl font-bold text-black">
        {feature.title}
      </h3>
      <p className="text-base font-medium leading-relaxed text-body-color flex-grow">
        {feature.paragraph}
      </p>
      <div className="mt-6">
        <button className="text-sm font-bold uppercase tracking-wider text-primary hover:text-black transition-colors duration-300">
          Learn More →
        </button>
      </div>
    </div>
  </motion.div>
);

const Features = () => {
  const [activeTab, setActiveTab] = useState<"residential" | "commercial">("residential");
  const [isExpanded, setIsExpanded] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleTabChange = (tab: "residential" | "commercial") => {
    setActiveTab(tab);
    setIsExpanded(false);
  };

  const filteredItems = featuresData.filter(
    (f) => f.category === activeTab || f.category === "both"
  );

  const displayedItems = isExpanded ? filteredItems : filteredItems.slice(0, 6);
  const hasMoreThanSix = filteredItems.length > 6;

  return (
    <section id="features" className="py-16 md:py-20 lg:py-28 bg-[#F9FAFB] overflow-hidden">
      <div className="container">
        <SectionTitle
          title="Our Professional Services"
          paragraph="Expert exterior cleaning solutions for homes and businesses across the Chicago North Shore. Quality you can see, protection you can trust."
          center
          width="640px"
        />

        {/* Переключатель вкладок с анимацией ползунка */}
        <div className="mb-16 flex justify-center">
          <div className="relative flex w-full max-w-[400px] rounded-full bg-white p-1 shadow-one border border-stroke">
            <motion.div
              className="absolute h-[calc(100%-8px)] w-[calc(50%-4px)] rounded-full bg-primary"
              initial={false}
              animate={{ x: activeTab === "residential" ? 0 : "100%" }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
            />
            
            <button
              onClick={() => handleTabChange("residential")}
              className={`relative z-10 w-1/2 rounded-full py-3 text-sm font-bold transition-colors duration-300 ${
                activeTab === "residential" ? "text-white" : "text-body-color hover:text-primary"
              }`}
            >
              Residential
            </button>
            <button
              onClick={() => handleTabChange("commercial")}
              className={`relative z-10 w-1/2 rounded-full py-3 text-sm font-bold transition-colors duration-300 ${
                activeTab === "commercial" ? "text-white" : "text-body-color hover:text-primary"
              }`}
            >
              Commercial
            </button>
          </div>
        </div>

        {/* Сетка с AnimatePresence для анимации входа/выхода */}
        <motion.div 
          layout
          className="grid grid-cols-1 gap-x-8 gap-y-10 md:grid-cols-2 lg:grid-cols-3 min-h-[500px]"
        >
          <AnimatePresence mode="popLayout">
            {displayedItems.map((feature) => (
              <SingleFeature key={`${activeTab}-${feature.id}`} feature={feature} />
            ))}
          </AnimatePresence>
        </motion.div>

        {hasMoreThanSix && (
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
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 7.5L10 12.5L15 7.5" />
                </svg>
              </motion.span>
            </button>
          </div>
        )}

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


