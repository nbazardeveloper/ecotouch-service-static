"use client";

import SectionTitle from "../Common/SectionTitle";
import SingleTestimonial from "./SingleTestimonial";
import testimonialsData from "./testimonialsData";
import GoogleReviewsBadge from "@/components/Common/GoogleReviewsBadge";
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
          paragraph="Join hundreds of satisfied homeowners across Chicago and the surrounding suburbs who trust EcoTouch for their exterior care."
          center
          light
        />

        <div className="mb-10 flex justify-center">
          <GoogleReviewsBadge />
        </div>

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