"use client";
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

/**
 * Single File Architecture for Preview Stability
 * Includes: Data, Components, Motion Logic, and Contact Modal
 */

// --- 1. TYPES ---
export type ServiceFeature = {
  id: number;
  icon: React.ReactNode;
  title: string;
  paragraph: string;
  category: "residential" | "commercial" | "both";
};

// --- 2. DATA ---
const featuresData: ServiceFeature[] = [
  {
    id: 1,
    category: "both",
    icon: (
      <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
        <line x1="9" y1="3" x2="9" y2="21" />
        <line x1="3" y1="9" x2="21" y2="9" />
      </svg>
    ),
    title: "Window Cleaning",
    paragraph: "Crystal clear, streak-free windows for any building size or architectural complexity.",
  },
  {
    id: 2,
    category: "both",
    icon: (
      <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M12 22a7 7 0 0 0 7-7c0-2-1-3.9-3-5.5s-3-4-4-6.5c-1 2.5-2 4.9-4 6.5C6 11.1 5 13 5 15a7 7 0 0 0 7 7z" />
      </svg>
    ),
    title: "Pressure Washing",
    paragraph: "Deep cleaning for driveways, patios, and sidewalks to restore their original look.",
  },
  {
    id: 3,
    category: "both",
    icon: (
      <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2" />
      </svg>
    ),
    title: "Soft Washing",
    paragraph: "Safe, low-pressure cleaning for delicate siding and roofs to remove algae and mold.",
  },
  {
    id: 4,
    category: "both",
    icon: (
      <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
      </svg>
    ),
    title: "Efflorescence Removal",
    paragraph: "Professional removal of white salt deposits from brick and stone surfaces.",
  },
  {
    id: 5,
    category: "residential",
    icon: (
      <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
      </svg>
    ),
    title: "Gutter Cleaning",
    paragraph: "Complete debris removal and downspout testing to protect your home's foundation.",
  },
  {
    id: 6,
    category: "residential",
    icon: (
      <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M12 3v10M12 21v-4M8 7l4-4 4 4" />
      </svg>
    ),
    title: "Holiday Lighting",
    paragraph: "Professional Christmas and holiday light installation, removal, and safe storage.",
  },
  {
    id: 7,
    category: "residential",
    icon: (
      <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
        <circle cx="12" cy="10" r="3" />
      </svg>
    ),
    title: "Deck Staining",
    paragraph: "Premium restoration and protection for outdoor wooden decks and fences.",
  },
  {
    id: 8,
    category: "residential",
    icon: (
      <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z" />
        <line x1="4" y1="22" x2="4" y2="15" />
      </svg>
    ),
    title: "Paver Sealing",
    paragraph: "Seal your patio pavers to enhance color and prevent weed growth between joints.",
  },
  {
    id: 9,
    category: "residential",
    icon: (
      <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <circle cx="12" cy="12" r="10" />
        <path d="M8 14s1.5 2 4 2 4-2 4-2" />
      </svg>
    ),
    title: "Rust Removal",
    paragraph: "Removal of stubborn irrigation and fertilizer rust stains from exterior surfaces.",
  },
  {
    id: 10,
    category: "commercial",
    icon: (
      <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <rect x="2" y="7" width="20" height="14" rx="2" />
        <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
      </svg>
    ),
    title: "Storefront Maintenance",
    paragraph: "Keep your business entryway inviting with regular window and sidewalk cleaning.",
  },
  {
    id: 11,
    category: "commercial",
    icon: (
      <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M11 12h2M12 11v2M12 2v2M4.93 4.93l1.41 1.41" />
      </svg>
    ),
    title: "Graffiti Removal",
    paragraph: "Fast and safe removal of unwanted graffiti without damaging the underlying surface.",
  },
  {
    id: 12,
    category: "commercial",
    icon: (
      <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M3 3h18v18H3zM9 3v18M3 9h18" />
      </svg>
    ),
    title: "Parking Garage Washing",
    paragraph: "Large-scale cleaning for commercial parking structures, removing tire marks and oil.",
  },
];

// --- 3. SUB-COMPONENTS ---

const SectionTitle = ({ title, paragraph, center, width }: any) => (
  <div className={`mb-12 ${center ? "text-center mx-auto" : ""}`} style={{ maxWidth: width }}>
    <h2 className="mb-4 text-3xl font-bold text-black sm:text-4xl md:text-[45px]">
      {title}
    </h2>
    <p className="text-base font-medium leading-relaxed text-body-color md:text-lg">
      {paragraph}
    </p>
  </div>
);

const SingleFeature = ({ feature }: { feature: ServiceFeature }) => (
  <motion.div
    layout
    initial={{ opacity: 0, scale: 0.9, y: 20 }}
    animate={{ opacity: 1, scale: 1, y: 0 }}
    exit={{ opacity: 0, scale: 0.9, y: 10 }}
    transition={{ duration: 0.4, ease: "easeOut" }}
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

// --- 4. CONTACT MODAL COMPONENT ---
const ContactModal = ({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) => {
  const [formData, setFormData] = useState({ name: "", email: "", phone: "", message: "" });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Здесь должна быть логика отправки на ecotouchservicecom@gmail.com (через API или сервис)
    console.log("Sending to ecotouchservicecom@gmail.com:", formData);
    
    setIsSubmitted(true);
    setFormData({ name: "", email: "", phone: "", message: "" });
    
    // Закрываем через 3 секунды после успеха
    setTimeout(() => {
      setIsSubmitted(false);
      onClose();
    }, 3000);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[99999] flex items-center justify-center p-4">
          <motion.div 
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/50 backdrop-blur-sm"
          />
          <motion.div 
            initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.9, opacity: 0 }}
            className="relative w-full max-w-[500px] rounded-2xl bg-white p-8 shadow-2xl"
          >
            <button onClick={onClose} className="absolute right-4 top-4 text-body-color hover:text-primary">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 6L6 18M6 6l12 12"/></svg>
            </button>

            {isSubmitted ? (
              <div className="py-10 text-center">
                <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-green-100 text-green-500">
                  <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><polyline points="20 6 9 17 4 12"/></svg>
                </div>
                <h3 className="text-2xl font-bold text-black">Thank You!</h3>
                <p className="mt-2 text-body-color">Your message has been sent successfully. We will contact you shortly.</p>
              </div>
            ) : (
              <>
                <h3 className="mb-6 text-2xl font-bold text-black">Get a Free Estimate</h3>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label className="mb-2 block text-sm font-medium text-black">Full Name *</label>
                    <input 
                      required type="text" value={formData.name}
                      onChange={(e) => setFormData({...formData, name: e.target.value})}
                      className="w-full rounded-lg border border-stroke bg-gray-50 px-4 py-3 text-body-color outline-none focus:border-primary"
                      placeholder="Enter your name"
                    />
                  </div>
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label className="mb-2 block text-sm font-medium text-black">Email *</label>
                      <input 
                        required type="email" value={formData.email}
                        onChange={(e) => setFormData({...formData, email: e.target.value})}
                        className="w-full rounded-lg border border-stroke bg-gray-50 px-4 py-3 text-body-color outline-none focus:border-primary"
                        placeholder="email@example.com"
                      />
                    </div>
                    <div>
                      <label className="mb-2 block text-sm font-medium text-black">Phone Number *</label>
                      <input 
                        required type="tel" value={formData.phone}
                        onChange={(e) => setFormData({...formData, phone: e.target.value})}
                        className="w-full rounded-lg border border-stroke bg-gray-50 px-4 py-3 text-body-color outline-none focus:border-primary"
                        placeholder="(123) 456-7890"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="mb-2 block text-sm font-medium text-black">Message</label>
                    <textarea 
                      rows={4} value={formData.message}
                      onChange={(e) => setFormData({...formData, message: e.target.value})}
                      className="w-full resize-none rounded-lg border border-stroke bg-gray-50 px-4 py-3 text-body-color outline-none focus:border-primary"
                      placeholder="Tell us about your project"
                    />
                  </div>
                  <button type="submit" className="w-full rounded-full bg-primary py-4 font-bold text-white shadow-signUp transition hover:bg-opacity-90">
                    Send Message
                  </button>
                </form>
              </>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

// --- 5. MAIN COMPONENT ---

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
    <section id="features" className="py-16 md:py-20 lg:py-28 bg-[#F9FAFB]">
      <div className="container">
        <SectionTitle
          title="Our Professional Services"
          paragraph="Expert exterior cleaning solutions for homes and businesses across the Chicago North Shore. Quality you can see, protection you can trust."
          center
          width="640px"
        />

        <div className="mb-16 flex justify-center">
          <div className="relative flex w-full max-w-[400px] rounded-full bg-white p-1 shadow-one border border-stroke">
            <motion.div
              className="absolute h-[calc(100%-8px)] w-[calc(50%-4px)] rounded-full bg-primary"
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

        <div className="mt-16 text-center border-t border-stroke pt-16">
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
        </div>
      </div>

      {/* Вызов модального окна */}
      <ContactModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </section>
  );
};

export default Features;






// "use client";
// import React, { useState } from "react";
// import { motion, AnimatePresence } from "framer-motion";

// /**
//  * Single File Architecture for Preview Stability
//  * Includes: Data, Components, and Motion Logic
//  */

// // --- 1. TYPES ---
// export type ServiceFeature = {
//   id: number;
//   icon: React.ReactNode;
//   title: string;
//   paragraph: string;
//   category: "residential" | "commercial" | "both";
// };

// // --- 2. DATA (featuresData content) ---
// const featuresData: ServiceFeature[] = [
//   // SHARED SERVICES (Both tabs)
//   {
//     id: 1,
//     category: "both",
//     icon: (
//       <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
//         <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
//         <line x1="9" y1="3" x2="9" y2="21" />
//         <line x1="3" y1="9" x2="21" y2="9" />
//       </svg>
//     ),
//     title: "Window Cleaning",
//     paragraph: "Crystal clear, streak-free windows for any building size or architectural complexity.",
//   },
//   {
//     id: 2,
//     category: "both",
//     icon: (
//       <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
//         <path d="M12 22a7 7 0 0 0 7-7c0-2-1-3.9-3-5.5s-3-4-4-6.5c-1 2.5-2 4.9-4 6.5C6 11.1 5 13 5 15a7 7 0 0 0 7 7z" />
//       </svg>
//     ),
//     title: "Pressure Washing",
//     paragraph: "Deep cleaning for driveways, patios, and sidewalks to restore their original look.",
//   },
//   {
//     id: 3,
//     category: "both",
//     icon: (
//       <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
//         <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2" />
//       </svg>
//     ),
//     title: "Soft Washing",
//     paragraph: "Safe, low-pressure cleaning for delicate siding and roofs to remove algae and mold.",
//   },
//   {
//     id: 4,
//     category: "both",
//     icon: (
//       <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
//         <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
//       </svg>
//     ),
//     title: "Efflorescence Removal",
//     paragraph: "Professional removal of white salt deposits from brick and stone surfaces.",
//   },
  
//   // RESIDENTIAL ONLY
//   {
//     id: 5,
//     category: "residential",
//     icon: (
//       <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
//         <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
//       </svg>
//     ),
//     title: "Gutter Cleaning",
//     paragraph: "Complete debris removal and downspout testing to protect your home's foundation.",
//   },
//   {
//     id: 6,
//     category: "residential",
//     icon: (
//       <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
//         <path d="M12 3v10M12 21v-4M8 7l4-4 4 4" />
//       </svg>
//     ),
//     title: "Holiday Lighting",
//     paragraph: "Professional Christmas and holiday light installation, removal, and safe storage.",
//   },
//   {
//     id: 7,
//     category: "residential",
//     icon: (
//       <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
//         <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
//         <circle cx="12" cy="10" r="3" />
//       </svg>
//     ),
//     title: "Deck Staining",
//     paragraph: "Premium restoration and protection for outdoor wooden decks and fences.",
//   },
//   {
//     id: 8,
//     category: "residential",
//     icon: (
//       <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
//         <path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z" />
//         <line x1="4" y1="22" x2="4" y2="15" />
//       </svg>
//     ),
//     title: "Paver Sealing",
//     paragraph: "Seal your patio pavers to enhance color and prevent weed growth between joints.",
//   },
//   {
//     id: 9,
//     category: "residential",
//     icon: (
//       <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
//         <circle cx="12" cy="12" r="10" />
//         <path d="M8 14s1.5 2 4 2 4-2 4-2" />
//       </svg>
//     ),
//     title: "Rust Removal",
//     paragraph: "Removal of stubborn irrigation and fertilizer rust stains from exterior surfaces.",
//   },

//   // COMMERCIAL ONLY
//   {
//     id: 10,
//     category: "commercial",
//     icon: (
//       <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
//         <rect x="2" y="7" width="20" height="14" rx="2" />
//         <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
//       </svg>
//     ),
//     title: "Storefront Maintenance",
//     paragraph: "Keep your business entryway inviting with regular window and sidewalk cleaning.",
//   },
//   {
//     id: 11,
//     category: "commercial",
//     icon: (
//       <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
//         <path d="M11 12h2M12 11v2M12 2v2M4.93 4.93l1.41 1.41" />
//       </svg>
//     ),
//     title: "Graffiti Removal",
//     paragraph: "Fast and safe removal of unwanted graffiti without damaging the underlying surface.",
//   },
//   {
//     id: 12,
//     category: "commercial",
//     icon: (
//       <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
//         <path d="M3 3h18v18H3zM9 3v18M3 9h18" />
//       </svg>
//     ),
//     title: "Parking Garage Washing",
//     paragraph: "Large-scale cleaning for commercial parking structures, removing tire marks and oil.",
//   },
// ];

// // --- 3. SUB-COMPONENTS ---

// const SectionTitle = ({ title, paragraph, center, width }: any) => (
//   <div className={`mb-12 ${center ? "text-center mx-auto" : ""}`} style={{ maxWidth: width }}>
//     <h2 className="mb-4 text-3xl font-bold text-black  sm:text-4xl md:text-[45px]">
//       {title}
//     </h2>
//     <p className="text-base font-medium leading-relaxed text-body-color md:text-lg">
//       {paragraph}
//     </p>
//   </div>
// );

// const SingleFeature = ({ feature }: { feature: ServiceFeature }) => (
//   <motion.div
//     layout
//     initial={{ opacity: 0, scale: 0.9, y: 20 }}
//     animate={{ opacity: 1, scale: 1, y: 0 }}
//     exit={{ opacity: 0, scale: 0.9, y: 10 }}
//     transition={{ duration: 0.4, ease: "easeOut" }}
//     className="w-full h-full"
//   >
//     <div className="group h-full rounded-xl bg-white p-8 shadow-one hover:shadow-two duration-300 text-center border border-stroke/50 flex flex-col">
//       <div className="mx-auto mb-8 flex h-[70px] w-[70px] items-center justify-center rounded-2xl bg-primary bg-opacity-10 text-primary transition-all duration-300 group-hover:bg-primary group-hover:text-white">
//         {feature.icon}
//       </div>
//       <h3 className="mb-4 text-xl font-bold text-black">
//         {feature.title}
//       </h3>
//       <p className="text-base font-medium leading-relaxed text-body-color flex-grow">
//         {feature.paragraph}
//       </p>
//       <div className="mt-6">
//         <button className="text-sm font-bold uppercase tracking-wider text-primary hover:text-black transition-colors duration-300">
//           Learn More →
//         </button>
//       </div>
//     </div>
//   </motion.div>
// );

// // --- 4. MAIN COMPONENT ---

// const Features = () => {
//   const [activeTab, setActiveTab] = useState<"residential" | "commercial">("residential");
//   const [isExpanded, setIsExpanded] = useState(false);

//   const handleTabChange = (tab: "residential" | "commercial") => {
//     setActiveTab(tab);
//     setIsExpanded(false); // Reset expansion on tab change
//   };

//   const filteredItems = featuresData.filter(
//     (f) => f.category === activeTab || f.category === "both"
//   );

//   // UX Logic: show first 6 by default
//   const displayedItems = isExpanded ? filteredItems : filteredItems.slice(0, 6);
//   const hasMoreThanSix = filteredItems.length > 6;

//   return (
//     <section id="features" className="py-16 md:py-20 lg:py-28 bg-[#F9FAFB]">
//       <div className="container">
//         <SectionTitle
//           title="Our Professional Services"
//           paragraph="Expert exterior cleaning solutions for homes and businesses across the Chicago North Shore. Quality you can see, protection you can trust."
//           center
//           width="640px"
//         />

//         {/* Modern Tab Toggle */}
//         <div className="mb-16 flex justify-center">
//           <div className="relative flex w-full max-w-[400px] rounded-full bg-white p-1 shadow-one border border-stroke">
//             <motion.div
//               className="absolute h-[calc(100%-8px)] w-[calc(50%-4px)] rounded-full bg-primary"
//               animate={{ x: activeTab === "residential" ? 0 : "100%" }}
//               transition={{ type: "spring", stiffness: 300, damping: 30 }}
//             />
            
//             <button
//               onClick={() => handleTabChange("residential")}
//               className={`relative z-10 w-1/2 rounded-full py-3 text-sm font-bold transition-colors duration-300 ${
//                 activeTab === "residential" ? "text-white" : "text-body-color hover:text-primary"
//               }`}
//             >
//               Residential
//             </button>
//             <button
//               onClick={() => handleTabChange("commercial")}
//               className={`relative z-10 w-1/2 rounded-full py-3 text-sm font-bold transition-colors duration-300 ${
//                 activeTab === "commercial" ? "text-white" : "text-body-color hover:text-primary"
//               }`}
//             >
//               Commercial
//             </button>
//           </div>
//         </div>

//         {/* Feature Grid with Animation */}
//         <motion.div 
//           layout
//           className="grid grid-cols-1 gap-x-8 gap-y-10 md:grid-cols-2 lg:grid-cols-3 min-h-[500px]"
//         >
//           <AnimatePresence mode="popLayout">
//             {displayedItems.map((feature) => (
//               <SingleFeature key={`${activeTab}-${feature.id}`} feature={feature} />
//             ))}
//           </AnimatePresence>
//         </motion.div>

//         {/* "See More" Progressive Disclosure */}
//         {hasMoreThanSix && (
//           <div className="mt-12 text-center">
//             <button
//               onClick={() => setIsExpanded(!isExpanded)}
//               className="group inline-flex items-center text-base font-bold text-primary hover:text-black transition-colors duration-300"
//             >
//               <span>{isExpanded ? "Show Less" : "See All Services"}</span>
//               <motion.span
//                 animate={{ rotate: isExpanded ? 180 : 0 }}
//                 className="ml-2"
//               >
//                 <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
//                   <path d="M5 7.5L10 12.5L15 7.5" />
//                 </svg>
//               </motion.span>
//             </button>
//           </div>
//         )}

//         {/* Main CTA Section */}
//         <div className="mt-16 text-center border-t border-stroke pt-16">
//           <h3 className="mb-6 text-2xl font-bold text-black">
//             Ready to enhance your property's curb appeal?
//           </h3>
//           <motion.button 
//             whileHover={{ scale: 1.05 }}
//             whileTap={{ scale: 0.95 }}
//             className="rounded-full bg-primary px-12 py-5 text-base font-bold text-white shadow-signUp transition duration-300 hover:bg-opacity-90"
//           >
//             Get a Free Estimate
//           </motion.button>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default Features;

