"use client";

import { motion } from "framer-motion";

const locations = [
  "Chicago – North Side",
  "Northbrook",
  "Highland Park",
  "Winnetka",
  "Wilmette",
  "Glenview",
  "Evanston",
  "Lake Forest",
  "Deerfield",
  "Glencoe",
  "Kenilworth",
  "Lincolnshire",
  "Buffalo Grove",
];

const Locations = () => {
  return (
    <section className="relative z-10 py-16 md:py-20 lg:py-28 bg-white overflow-hidden">
      <div className="container">
        <div className="flex flex-wrap items-center -mx-4">
          
          {/* Левая часть: Текст и Оффер */}
          <div className="w-full px-4 lg:w-1/2">
            <div className="max-w-[540px] mb-12 lg:mb-0">
              <motion.span 
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                className="inline-block mb-4 text-sm font-bold uppercase tracking-widest text-primary"
              >
                Our Service Area
              </motion.span>
              <h2 className="mb-6 text-3xl font-bold text-black dark:text-white sm:text-4xl md:text-[45px] leading-tight">
                Serving Northbrook & Surrounding <span className="text-primary">Chicago Suburbs</span>
              </h2>
              <p className="mb-10 text-lg font-medium leading-relaxed text-body-color">
                Professional exterior cleaning for homes and businesses in 30+ communities. 
                We bring premium care to every corner of the North Shore.
              </p>
              
              <div className="flex items-center space-x-4">
               
                <a
                  href="/locations"
                  className="text-base font-bold text-black hover:text-primary transition duration-300 flex items-center"
                >
                  View all 30+ locations <span className="ml-2">→</span>
                </a>
              </div>
            </div>
          </div>

          {/* Правая часть: Сетка городов */}
          <div className="w-full px-4 lg:w-1/2">
            <div className="relative z-10 rounded-3xl bg-gray-light/50 p-8 md:p-12 border border-stroke dark:bg-dark dark:border-white/10">
              {/* Декоративный элемент "Карта" на фоне */}
              <div className="absolute top-0 right-0 -z-10 opacity-10 p-4">
                <svg width="150" height="150" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" className="text-primary">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                  <circle cx="12" cy="10" r="3"></circle>
                </svg>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-4 gap-x-8">
                {locations.map((city, index) => (
                  <motion.div 
                    key={index}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.05 }}
                    viewport={{ once: true }}
                    className="flex items-center group cursor-default"
                  >
                    <span className="mr-3 flex h-2 w-2 rounded-full bg-primary transition-all duration-300 group-hover:scale-150" />
                    <span className="text-base font-bold text-black dark:text-white transition-colors duration-300 group-hover:text-primary">
                      {city}
                    </span>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Locations;