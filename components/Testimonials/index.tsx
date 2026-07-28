"use client";

import SectionTitle from "../Common/SectionTitle";
import SingleTestimonial from "./SingleTestimonial";
import testimonialsData from "./testimonialsData";
import { motion, AnimatePresence } from "framer-motion";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";
import { useState } from "react";
import { openContactModal } from "@/lib/contactModal";

import "swiper/css";
import "swiper/css/pagination";

const Testimonials = () => {
  const [expanded, setExpanded] = useState(false);

  return (
    <section
      id="testimonials"
      className="relative z-10 py-16 md:py-20 lg:py-28 bg-[url('/images/hero/customersSay.webp')] bg-cover bg-center bg-no-repeat"
    >
      {/* Затемняющий оверлей */}
      <div className="absolute inset-0 bg-black/75" />

      <div className="container relative z-10">
        <SectionTitle
          title="What Our Customers Say"
          paragraph="Join hundreds of satisfied homeowners in Chicago's North Shore who trust EcoTouch for their exterior care."
          center
          light
        />

        <div className="mb-12 testimonials-carousel">
          <Swiper
            modules={[Pagination, Autoplay]}
            spaceBetween={30}
            slidesPerView={1}
            autoplay={{ delay: 5000, disableOnInteraction: false }}
            pagination={{ clickable: true }}
            breakpoints={{
              768: { slidesPerView: 2 },
              1024: { slidesPerView: 3 },
            }}
            className="pb-16"
          >
            {testimonialsData.map((testimonial) => (
              <SwiperSlide key={testimonial.id} className="h-auto">
                <SingleTestimonial testimonial={testimonial} />
              </SwiperSlide>
            ))}
          </Swiper>
        </div>

        {/* Expanded grid — shown when "Read all reviews" is clicked */}
        <AnimatePresence>
          {expanded && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.4, ease: "easeInOut" }}
              className="overflow-hidden mb-10"
            >
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {testimonialsData.map((testimonial) => (
                  <SingleTestimonial key={testimonial.id} testimonial={testimonial} />
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Links and Button under carousel */}
        <div className="flex flex-col items-center gap-6">
          <button
            onClick={() => setExpanded((prev) => !prev)}
            className="text-base font-semibold text-primary hover:text-white transition duration-300 underline underline-offset-4"
          >
            {expanded ? "Hide reviews ↑" : "Read all reviews →"}
          </button>

          <a
            href="https://maps.app.goo.gl/9SpyBPz6Ls8TBGM38"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm font-semibold text-white/80 hover:text-white transition-colors"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" className="fill-current text-yellow">
              <path d="M9.09815 0.361679L11.1054 6.06601H17.601L12.3459 9.59149L14.3532 15.2958L9.09815 11.7703L3.84309 15.2958L5.85035 9.59149L0.595291 6.06601H7.0909L9.09815 0.361679Z" />
            </svg>
            Leave us a review on Google
          </a>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="mt-4"
          >
            <button
              onClick={openContactModal}
              className="rounded-full bg-primary px-12 py-5 text-base font-bold text-white shadow-signUp transition duration-300 hover:bg-primary/90"
            >
              Book Online Now
            </button>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;