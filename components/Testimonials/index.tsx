"use client";

import Image from "next/image";
import SectionTitle from "../Common/SectionTitle";
import SingleTestimonial from "./SingleTestimonial";
import testimonialsData from "./testimonialsData";
import GoogleReviewsBadge from "@/components/Common/GoogleReviewsBadge";
import { GOOGLE_BUSINESS_URL } from "@/components/Contact/contactData";
import { motion } from "framer-motion";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";
import { openContactModal } from "@/lib/contactModal";

import "swiper/css";
import "swiper/css/pagination";

const Testimonials = () => {
  return (
    <section
      id="testimonials"
      className="relative z-10 py-16 md:py-20 lg:py-28"
    >
      {/* Фон через next/image, а не CSS-фоном: CSS-фон качался в
          полном размере сразу при загрузке страницы, а так он ленивый и
          уменьшен под ширину экрана. */}
      <Image
        src="/images/hero/customersSay.webp"
        alt=""
        fill
        sizes="100vw"
        className="-z-10 object-cover"
      />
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

        {/* Links and Button under carousel */}
        <div className="flex flex-col items-center gap-6">
          <a
            href={GOOGLE_BUSINESS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="text-base font-semibold text-primary hover:text-white transition duration-300 underline underline-offset-4"
          >
            See all reviews on Google →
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