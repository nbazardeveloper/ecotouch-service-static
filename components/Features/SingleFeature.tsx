"use client";
import Link from "next/link";
import { motion } from "framer-motion";
import { ServiceFeature } from "./featuresData";

const SingleFeature = ({ feature }: { feature: ServiceFeature }) => {
  const { icon, title, paragraph, path } = feature;

  const cardContent = (
    <div className="group h-full rounded-xl bg-white p-8 shadow-one hover:shadow-two duration-300 dark:bg-dark text-center border border-stroke/50 flex flex-col hover:bg-primary transition-colors cursor-pointer">
      {/* Icon */}
      <div className="mx-auto mb-8 flex h-[70px] w-[70px] items-center justify-center rounded-2xl bg-primary bg-opacity-10 text-primary transition-all duration-300 group-hover:bg-white/20">
        {icon}
      </div>

      {/* Text */}
      <h3 className="mb-4 text-xl font-bold text-black dark:text-white transition-colors duration-300 group-hover:text-white">
        {title}
      </h3>
      <p className="text-base font-medium leading-relaxed text-body-color mb-6 flex-grow transition-colors duration-300 group-hover:text-white/80">
        {paragraph}
      </p>

      {/* CTA */}
      <div className="mt-auto">
        <span className="text-sm font-bold uppercase tracking-wider text-primary transition-colors duration-300 group-hover:text-white">
          Learn More →
        </span>
      </div>
    </div>
  );

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className="w-full h-full"
    >
      {path ? (
        <Link href={path} className="block h-full">
          {cardContent}
        </Link>
      ) : (
        cardContent
      )}
    </motion.div>
  );
};

export default SingleFeature;