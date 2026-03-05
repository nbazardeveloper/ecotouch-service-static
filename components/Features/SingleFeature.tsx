"use client";
import { motion } from "framer-motion";
import { ServiceFeature } from "./featuresData";

const SingleFeature = ({ feature }: { feature: ServiceFeature }) => {
  const { icon, title, paragraph } = feature;

  return (
    <motion.div
      layout // Автоматически анимирует изменение позиции в сетке
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className="w-full"
    >
      <div className="group h-full rounded-xl bg-white p-8 shadow-one hover:shadow-two duration-300 dark:bg-dark text-center border border-stroke/50 flex flex-col">
        {/* Иконка */}
        <div className="mx-auto mb-8 flex h-[70px] w-[70px] items-center justify-center rounded-2xl bg-primary bg-opacity-10 text-primary transition-all duration-300 group-hover:bg-primary group-hover:text-white">
          {icon}
        </div>
        
        {/* Текст */}
        <h3 className="mb-4 text-xl font-bold text-black dark:text-white">
          {title}
        </h3>
        <p className="text-base font-medium leading-relaxed text-body-color mb-6 flex-grow">
          {paragraph}
        </p>
        
        {/* Кнопка */}
        <div className="mt-auto">
          <button className="text-sm font-bold uppercase tracking-wider text-primary hover:text-black transition-colors duration-300">
            Learn more →
          </button>
        </div>
      </div>
    </motion.div>
  );
};

export default SingleFeature;


// SingleFeature.tsx

// import { Feature } from "@/types/feature";

// const SingleFeature = ({ feature }: { feature: Feature }) => {
//   const { icon, title, paragraph } = feature;
//   return (
//     <div className="w-full">
//       <div className="wow fadeInUp" data-wow-delay=".15s">
//         <div className="mb-10 flex h-[70px] w-[70px] items-center justify-center rounded-md bg-primary bg-opacity-10 text-primary">
//           {icon}
//         </div>
//         <h3 className="mb-5 text-xl font-bold text-black dark:text-white sm:text-2xl lg:text-xl xl:text-2xl">
//           {title}
//         </h3>
//         <p className="pr-[10px] text-base font-medium leading-relaxed text-body-color">
//           {paragraph}
//         </p>
//       </div>
//     </div>
//   );
// };

// export default SingleFeature;
