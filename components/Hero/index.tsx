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
                  href="/contact"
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






// import Image from "next/image";
// import Link from "next/link";

// const Hero = () => {
//   return (
//     <section
//       id="home"
//       className="relative z-10 flex h-[90vh] min-h-[600px] items-center justify-center overflow-hidden bg-black pt-[80px]"
//     >
//       {/* ФОН */}
//       <div className="absolute inset-0 z-0">
//         <div className="absolute inset-0 z-[1] bg-black/50" />
//         <Image
//           src="/images/hero/cleaning-bg.jpg"
//           alt="Cleaning"
//           fill
//           className="object-cover"
//           priority
//         />
//       </div>

//       <div className="container relative z-10">
//         <div className="flex justify-center">
//           {/* Увеличили ширину до 100%, чтобы текст не шел по одному слову */}
//           <div className="w-full text-center text-white">
            
//             <div className="wow fadeInUp" data-wow-delay=".2s">
//               <h1 className="mb-6 text-4xl font-black leading-tight sm:text-5xl md:text-6xl drop-shadow-md">
//                 Eco-Friendly Exterior Care <br className="hidden sm:block" />
//                 for Chicago’s North Shore
//               </h1>
              
//               <p className="mx-auto mb-10 max-w-[800px] text-lg font-medium text-white/90 sm:text-xl">
//                 Where quality becomes visible. We provide professional cleaning services 
//                 that protect your home and the environment.
//               </p>
              
//               <div className="flex flex-col items-center justify-center space-y-4 sm:flex-row sm:space-x-4 sm:space-y-0">
//                 <Link
//                   href="/contact"
//                   className="w-[240px] rounded-full bg-primary py-4 text-base font-bold text-white shadow-xl hover:bg-opacity-90 transition-all"
//                 >
//                   Book Online
//                 </Link>
//                 <Link
//                   href="tel:+18472307447"
//                   className="w-[240px] rounded-full border-2 border-white py-4 text-base font-bold text-white hover:bg-white hover:text-black transition-all"
//                 >
//                   Call Now
//                 </Link>
//               </div>
//             </div>

//           </div>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default Hero;
////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
// import Link from "next/link";

// const Hero = () => {
//   return (
//     <section
//       id="home"
//       className="relative z-10 flex min-h-screen items-center justify-center overflow-hidden pt-[100px] pb-16"
//     >
//       {/* 1. ФОН И УМНОЕ НАЛОЖЕНИЕ */}
//       <div className="absolute inset-0 z-[-1] bg-black/45">
//         {/* Градиентный оверлей: сверху темнее, чтобы выделить белый текст */}
//         <div className="absolute inset-0 bg-black/50 sm:bg-black/40 z-[1]" />
//         <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/40 z-[2]" />
        
//         <Image
//           src="/images/hero/cleaning-bg.jpg"
//           alt="Professional Cleaning"
//           className="h-full w-full object-cover opacity-90" 
//         />
//       </div>

//       {/* 2. КОНТЕЙНЕР С ОГРАНИЧЕНИЕМ ШИРИНЫ (80% на десктопе) */}
//       <div className="container mx-auto px-4">
//         <div className="flex justify-center">
//           {/* max-w-[900px] ограничивает контент, чтобы он не расплывался */}
//           <div className="w-full max-w-[900px] text-center">
            
//             <div className="wow fadeInUp" data-wow-delay=".2s">
//               {/* Заголовок: увеличили жирность и добавили небольшую тень тексту */}
//               <h1 className="mb-6 text-3xl font-black leading-tight text-white drop-shadow-md sm:text-5xl md:text-6xl">
//                 Eco-Friendly Exterior Care for Chicago’s North Shore
//               </h1>
              
//               {/* Параграф: ограничили ширину самого текста внутри блока */}
//               <p className="mx-auto mb-10 max-w-[700px] text-lg font-medium text-white/90 drop-shadow-sm sm:text-xl">
//                 Where quality becomes visible. We provide professional cleaning services 
//                 that protect your home and the environment.
//               </p>
              
//               {/* КНОПКИ: одинаковый размер и центрирование */}
//               <div className="flex flex-col items-center justify-center space-y-4 sm:flex-row sm:space-x-4 sm:space-y-0">
//                 <Link
//                   href="/contact"
//                   className="w-full sm:w-[220px] rounded-full bg-primary px-9 py-4 text-base font-bold text-white shadow-xl hover:bg-opacity-90 hover:scale-105 transition-all text-center"
//                 >
//                   Book Online
//                 </Link>
//                 <Link
//                   href="tel:+1234567890"
//                   className="w-full sm:w-[220px] rounded-full border-2 border-white bg-transparent px-9 py-4 text-base font-bold text-white shadow-xl hover:bg-white hover:text-dark hover:scale-105 transition-all text-center"
//                 >
//                   Call Now
//                 </Link>
//               </div>

//               {/* SOCIAL PROOF (Звезды) */}
//               <div className="mt-12 flex flex-col items-center space-y-3">
//                 <div className="flex items-center space-x-2">
//                   <div className="flex text-yellow-400 text-2xl drop-shadow-md">
//                     ★★★★★
//                   </div>
//                 </div>
//                 <p className="text-sm font-bold uppercase tracking-widest text-white/80">
//                   800+ 5-Star Google Reviews
//                 </p>
//               </div>
//             </div>

//           </div>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default Hero;

