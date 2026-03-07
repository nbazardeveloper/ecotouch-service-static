// "use client";
// import Image from "next/image";
// import Link from "next/link";
// import { usePathname } from "next/navigation";
// import { useEffect, useState } from "react";
// import menuData from "./menuData";

// const Header = () => {
//   const [navbarOpen, setNavbarOpen] = useState(false);
//   const [sticky, setSticky] = useState(false);
//   const [openIndex, setOpenIndex] = useState(-1);
//   const usePathName = usePathname();

//   useEffect(() => {
//     const handleSticky = () => setSticky(window.scrollY >= 40);
//     window.addEventListener("scroll", handleSticky);
//     return () => window.removeEventListener("scroll", handleSticky);
//   }, []);

//   return (
//     <div className={`left-0 top-0 z-[9999] w-full transition-all duration-300 ${
//       sticky ? "fixed shadow-sticky backdrop-blur-sm bg-white/95" : "absolute bg-transparent"
//     }`}>
      
//       {/* --- TOP BAR --- */}
//       <div className="bg-primary py-2 text-white font-jakarta text-[13px]">
//         <div className="container flex justify-center md:justify-between items-center">
//           <span className="font-semibold tracking-wide">Serving Northbrook & North Shore Suburbs</span>
//           <div className="hidden md:flex gap-6 items-center">
//             <span>🕒 Mon - Sat: 8:00 AM - 6:00 PM</span>
//             <a href="tel:+12244464506" className="font-bold hover:underline tracking-tight">📞 (224) 446-4506</a>
//           </div>
//         </div>
//       </div>

//       <header className="bg-white border-b border-gray-100 flex w-full items-center">
//         <div className="container relative flex items-center justify-between">
          
//           <div className="w-40 md:w-52 py-4 shrink-0">
//             <Link href="/">
//               <Image src="/images/logo/logo.png" alt="logo" width={200} height={50} priority className="w-full h-auto" />
//             </Link>
//           </div>

//           <div className="flex flex-1 items-center justify-end">
            
//             <div className="lg:hidden mr-4">
//               <a href="tel:+12244464506" className="rounded-full bg-primary px-6 py-3 text-[14px] font-black text-white shadow-md btn-animate">
//                 Call Now
//               </a>
//             </div>

//             <button 
//               onClick={() => setNavbarOpen(!navbarOpen)} 
//               className="block lg:hidden p-2 outline-none"
//               aria-label="Toggle Menu"
//             >
//               <span className={`relative my-1.5 block h-0.5 w-6 bg-dark transition-all duration-300 ${navbarOpen ? "top-[8px] rotate-45" : ""}`} />
//               <span className={`relative my-1.5 block h-0.5 w-6 bg-dark transition-all duration-300 ${navbarOpen ? "opacity-0" : ""}`} />
//               <span className={`relative my-1.5 block h-0.5 w-6 bg-dark transition-all duration-300 ${navbarOpen ? "-top-[8px] -rotate-45" : ""}`} />
//             </button>

//             {/* НАВИГАЦИЯ: СКРОЛЛ ДЛЯ МОБИЛЬНОГО */}
//             <nav className={`absolute lg:static bg-white lg:bg-transparent top-full right-0 w-[300px] lg:w-auto p-6 lg:p-0 rounded-xl border lg:border-none shadow-xl lg:shadow-none transition-all duration-300 overflow-y-auto max-h-[80vh] lg:max-h-none lg:overflow-visible ${
//               navbarOpen ? "opacity-100 visible" : "invisible opacity-0 lg:visible lg:opacity-100"
//             }`}>
//               <ul className="block lg:flex lg:space-x-10">
//                 {menuData.map((menuItem, index) => (
//                   <li key={index} className="group relative">
//                     {menuItem.path ? (
//                       <Link
//                         href={menuItem.path}
//                         onClick={() => setNavbarOpen(false)}
//                         className={`flex py-3 lg:py-8 text-base transition-colors ${
//                           usePathName === menuItem.path ? "text-primary" : "text-dark hover:text-primary"
//                         }`}
//                       >
//                         {menuItem.title}
//                       </Link>
//                     ) : (
//                       <>
//                         <div 
//                           onClick={() => setOpenIndex(openIndex === index ? -1 : index)}
//                           className="flex cursor-pointer items-center justify-between py-3 lg:py-8 text-base text-dark group-hover:text-primary"
//                         >
//                           {menuItem.title}
//                           <span className={`ml-1 transition-transform duration-300 ${openIndex === index ? "rotate-180" : ""}`}>
//                             <svg width="12" height="12" viewBox="0 0 15 14" fill="currentColor"><path d="M7.81866 10.1827C7.64351 10.1827 7.46835 10.1155 7.33392 9.98106L2.40803 5.05518C2.13917 4.78632 2.13917 4.35083 2.40803 4.08198C2.67689 3.81312 3.11238 3.81312 3.38124 4.08198L7.81866 8.5194L12.2561 4.08198C12.5249 3.81312 12.9604 3.81312 13.2293 4.08198C13.4981 4.35083 13.4981 4.78632 13.2293 5.05518L8.3034 9.98106C8.16897 10.1155 7.99381 10.1827 7.81866 10.1827Z"/></svg>
//                           </span>
//                         </div>

//                         {/* МЕГА-МЕНЮ: СКРОЛЛ ДЛЯ ДЕСКТОПА И МОБИЛЬНОГО */}
//                         <div className={`lg:absolute lg:invisible lg:group-hover:visible bg-white lg:shadow-2xl lg:border-t-4 lg:border-primary lg:top-full lg:-left-20 p-6 lg:p-10 lg:w-[750px] rounded-b-xl transition-all duration-200 overflow-y-auto max-h-[70vh] ${
//                           openIndex === index ? "block" : "hidden lg:block"
//                         }`}>
//                           <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
//                             {menuItem.residential && (
//                               <div>
//                                 <h3 className="font-bebas text-primary text-xl border-b border-gray-100 mb-6 pb-2 tracking-widest uppercase">Residential</h3>
//                                 <div className="space-y-5">
//                                   {menuItem.residential.map((res: any, i: number) => (
//                                     <div key={i}>
//                                       <Link href={res.path} onClick={() => setNavbarOpen(false)} className="text-[15px] text-dark hover:text-primary transition-colors block leading-tight">{res.title}</Link>
//                                       {res.sub && (
//                                         <div className="mt-2 flex flex-col gap-2 pl-3 border-l-2 border-gray-100">
//                                           {Array.isArray(res.sub) ? (
//                                             res.sub.map((s: string, idx: number) => (
//                                               <Link key={idx} href={res.path} onClick={() => setNavbarOpen(false)} className="text-[12px] text-gray-500 italic leading-snug hover:text-primary transition-colors">• {s}</Link>
//                                             ))
//                                           ) : (
//                                             <Link href={res.path} onClick={() => setNavbarOpen(false)} className="text-[12px] text-gray-500 italic leading-snug hover:text-primary transition-colors">• {res.sub}</Link>
//                                           )}
//                                         </div>
//                                       )}
//                                     </div>
//                                   ))}
//                                 </div>
//                               </div>
//                             )}

//                             {menuItem.commercial && (
//                               <div className="pt-8 lg:pt-0 border-t lg:border-t-0 lg:border-l lg:pl-10 border-gray-100">
//                                 <h3 className="font-bebas text-primary text-xl border-b border-gray-100 mb-6 pb-2 tracking-widest uppercase">Commercial</h3>
//                                 <div className="space-y-5">
//                                   {menuItem.commercial.map((com: any, i: number) => (
//                                     <Link key={i} href={com.path} onClick={() => setNavbarOpen(false)} className="text-[15px] text-dark hover:text-primary transition-colors block leading-tight">{com.title}</Link>
//                                   ))}
//                                 </div>
//                               </div>
//                             )}
//                           </div>
//                         </div>
//                       </>
//                     )}
//                   </li>
//                 ))}
//               </ul>
//             </nav>

//             <div className="hidden lg:flex items-center pl-10">
//               <Link href="/contact" className="rounded-full bg-primary px-8 py-3.5 text-base font-bold text-white shadow-lg shadow-primary/20 hover:bg-dark btn-animate">
//                 Book Online
//               </Link>
//             </div>
            
//           </div>
//         </div>
//       </header>
//     </div>
//   );
// };

// export default Header;
"use client";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import menuData from "./menuData";

const Header = () => {
  const [navbarOpen, setNavbarOpen] = useState(false);
  const [sticky, setSticky] = useState(false);
  const [openIndex, setOpenIndex] = useState(-1);
  const usePathName = usePathname();

  useEffect(() => {
    const handleSticky = () => setSticky(window.scrollY >= 40);
    window.addEventListener("scroll", handleSticky);
    return () => window.removeEventListener("scroll", handleSticky);
  }, []);

  return (
    <div className={`left-0 top-0 z-[9999] w-full transition-all duration-300 ${
      sticky ? "fixed shadow-sticky backdrop-blur-sm bg-white/95" : "absolute bg-transparent"
    }`}>
      
      {/* --- TOP BAR --- */}
      <div className="bg-primary py-2 text-white font-jakarta text-[13px]">
        <div className="container flex justify-center md:justify-between items-center">
          <span className="font-semibold tracking-wide">Serving Northbrook & North Shore Suburbs</span>
          <div className="hidden md:flex gap-6 items-center">
            <span>🕒 Mon - Sat: 8:00 AM - 6:00 PM</span>
            <a href="tel:+12244464506" className="font-bold hover:underline tracking-tight">📞 (224) 446-4506</a>
          </div>
        </div>
      </div>

      <header className="bg-white border-b border-gray-100 flex w-full items-center">
        <div className="container relative flex items-center justify-between">
          
          <div className="w-40 md:w-52 py-4 shrink-0">
            <Link href="/">
              <Image src="/images/logo/logo.png" alt="logo" width={200} height={50} priority className="w-full h-auto" />
            </Link>
          </div>

          <div className="flex flex-1 items-center justify-end">
            
            <div className="lg:hidden mr-4">
              <a href="tel:+12244464506" className="rounded-full bg-primary px-6 py-3 text-[14px] font-black text-white shadow-md btn-animate">
                Call Now
              </a>
            </div>

            <button 
              onClick={() => setNavbarOpen(!navbarOpen)} 
              className="block lg:hidden p-2 outline-none"
              aria-label="Toggle Menu"
            >
              <span className={`relative my-1.5 block h-0.5 w-6 bg-dark transition-all duration-300 ${navbarOpen ? "top-[8px] rotate-45" : ""}`} />
              <span className={`relative my-1.5 block h-0.5 w-6 bg-dark transition-all duration-300 ${navbarOpen ? "opacity-0" : ""}`} />
              <span className={`relative my-1.5 block h-0.5 w-6 bg-dark transition-all duration-300 ${navbarOpen ? "-top-[8px] -rotate-45" : ""}`} />
            </button>

            {/* ГЛАВНЫЙ КОНТЕЙНЕР НАВИГАЦИИ (Единственный скролл на мобильном) */}
            <nav className={`absolute lg:static bg-white lg:bg-transparent top-full right-0 w-[300px] lg:w-auto p-6 lg:p-0 rounded-xl border lg:border-none shadow-xl lg:shadow-none transition-all duration-300 overflow-y-auto max-h-[85vh] lg:max-h-none lg:overflow-visible ${
              navbarOpen ? "opacity-100 visible" : "invisible opacity-0 lg:visible lg:opacity-100"
            }`}>
              <ul className="block lg:flex lg:space-x-10">
                {menuData.map((menuItem, index) => (
                  <li key={index} className="group relative">
                    {menuItem.path ? (
                      <Link
                        href={menuItem.path}
                        onClick={() => setNavbarOpen(false)}
                        className={`flex py-3 lg:py-8 text-base transition-colors ${
                          usePathName === menuItem.path ? "text-primary" : "text-dark hover:text-primary"
                        }`}
                      >
                        {menuItem.title}
                      </Link>
                    ) : (
                      <>
                        <div 
                          onClick={() => setOpenIndex(openIndex === index ? -1 : index)}
                          className="flex cursor-pointer items-center justify-between py-3 lg:py-8 text-base text-dark group-hover:text-primary"
                        >
                          {menuItem.title}
                          <span className={`ml-1 transition-transform duration-300 ${openIndex === index ? "rotate-180" : ""}`}>
                            <svg width="12" height="12" viewBox="0 0 15 14" fill="currentColor"><path d="M7.81866 10.1827C7.64351 10.1827 7.46835 10.1155 7.33392 9.98106L2.40803 5.05518C2.13917 4.78632 2.13917 4.35083 2.40803 4.08198C2.67689 3.81312 3.11238 3.81312 3.38124 4.08198L7.81866 8.5194L12.2561 4.08198C12.5249 3.81312 12.9604 3.81312 13.2293 4.08198C13.4981 4.35083 13.4981 4.78632 13.2293 5.05518L8.3034 9.98106C8.16897 10.1155 7.99381 10.1827 7.81866 10.1827Z"/></svg>
                          </span>
                        </div>

                        {/* МЕГА-МЕНЮ: Теперь на мобильном оно просто раскрывается вниз без собственного скролла */}
                        <div className={`lg:absolute lg:invisible lg:group-hover:visible bg-white lg:shadow-2xl lg:border-t-4 lg:border-primary lg:top-full lg:-left-20 p-6 lg:p-10 lg:w-[750px] rounded-b-xl transition-all duration-200 lg:overflow-y-auto lg:max-h-[70vh] ${
                          openIndex === index ? "block" : "hidden lg:block"
                        }`}>
                          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                            {menuItem.residential && (
                              <div>
                                <h3 className="font-bebas text-primary text-xl border-b border-gray-100 mb-6 pb-2 tracking-widest uppercase">Residential</h3>
                                <div className="space-y-5">
                                  {menuItem.residential.map((res: any, i: number) => (
                                    <div key={i}>
                                      <Link href={res.path} onClick={() => setNavbarOpen(false)} className="text-[15px] text-dark hover:text-primary transition-colors block leading-tight">{res.title}</Link>
                                      {res.sub && (
                                        <div className="mt-2 flex flex-col gap-2 pl-3 border-l-2 border-gray-100">
                                          {Array.isArray(res.sub) ? (
                                            res.sub.map((s: string, idx: number) => (
                                              <Link key={idx} href={res.path} onClick={() => setNavbarOpen(false)} className="text-[12px] text-gray-500 italic leading-snug hover:text-primary transition-colors">• {s}</Link>
                                            ))
                                          ) : (
                                            <Link href={res.path} onClick={() => setNavbarOpen(false)} className="text-[12px] text-gray-500 italic leading-snug hover:text-primary transition-colors">• {res.sub}</Link>
                                          )}
                                        </div>
                                      )}
                                    </div>
                                  ))}
                                </div>
                              </div>
                            )}

                            {menuItem.commercial && (
                              <div className="pt-8 lg:pt-0 border-t lg:border-t-0 lg:border-l lg:pl-10 border-gray-100">
                                <h3 className="font-bebas text-primary text-xl border-b border-gray-100 mb-6 pb-2 tracking-widest uppercase">Commercial</h3>
                                <div className="space-y-5">
                                  {menuItem.commercial.map((com: any, i: number) => (
                                    <Link key={i} href={com.path} onClick={() => setNavbarOpen(false)} className="text-[15px] text-dark hover:text-primary transition-colors block leading-tight">{com.title}</Link>
                                  ))}
                                </div>
                              </div>
                            )}
                          </div>
                        </div>
                      </>
                    )}
                  </li>
                ))}
              </ul>
            </nav>

            <div className="hidden lg:flex items-center pl-10">
              <Link href="/contact" className="rounded-full bg-primary px-8 py-3.5 text-base font-bold text-white shadow-lg shadow-primary/20 hover:bg-dark btn-animate">
                Book Online
              </Link>
            </div>
            
          </div>
        </div>
      </header>
    </div>
  );
};

export default Header;