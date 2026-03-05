"use client";
import React from "react";
import { motion } from "framer-motion";

const Hero = () => {
  return (
    <section
      id="home"
      className="relative z-10 flex h-[90vh] min-h-[600px] items-center justify-center overflow-hidden bg-black pt-[80px]"
    >
      {/* ФОН */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 z-[1] bg-black/50" />
        <motion.div
          initial={{ scale: 1.1, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          className="h-full w-full"
        >
          {/* Заменено на стандартный img для совместимости в Canvas */}
          <img
            src="/images/hero/cleaning-bg.jpg"
            alt="Cleaning"
            className="h-full w-full object-cover"
          />
        </motion.div>
      </div>

      <div className="container relative z-10">
        <div className="flex justify-center">
          <div className="w-full text-center text-white">
            
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <h1 className="mb-6 text-4xl font-black leading-tight sm:text-5xl md:text-6xl drop-shadow-md">
                Eco-Friendly Exterior Care <br className="hidden sm:block" />
                for Chicago’s North Shore
              </h1>
              
              <motion.p 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.4 }}
                className="mx-auto mb-10 max-w-[800px] text-lg font-medium text-white/90 sm:text-xl"
              >
                Where quality becomes visible. We provide professional cleaning services 
                that protect your home and the environment.
              </motion.p>
              
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.6 }}
                className="flex flex-col items-center justify-center space-y-4 sm:flex-row sm:space-x-4 sm:space-y-0"
              >
                {/* Заменено на стандартный <a> для совместимости в Canvas */}
                <a
                  href="/"
                  className="w-[240px] rounded-full bg-primary py-4 text-base font-bold text-white shadow-xl hover:bg-opacity-90 transition-all flex items-center justify-center"
                >
                  Book Online
                </a>
                <a
                  href="tel:+18472307447"
                  className="w-[240px] rounded-full border-2 border-white py-4 text-base font-bold text-white hover:bg-white hover:text-black transition-all flex items-center justify-center"
                >
                  Call Now
                </a>
              </motion.div>
            </motion.div>

          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;

