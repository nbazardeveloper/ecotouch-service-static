"use client";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import menuData from "./menuData";

const Header = () => {
  const [navbarOpen, setNavbarOpen] = useState(false);
  const [sticky, setSticky] = useState(false);
  // 1. ДОБАВИЛИ STATE ДЛЯ ПОДМЕНЮ
  const [openIndex, setOpenIndex] = useState(-1); 
  
  const navbarToggleHandler = () => setNavbarOpen(!navbarOpen);

  // 2. ФУНКЦИЯ ОБРАБОТКИ КЛИКА
  const handleSubmenu = (index: number) => {
    if (openIndex === index) {
      setOpenIndex(-1);
    } else {
      setOpenIndex(index);
    }
  };

  const handleStickyNavbar = () => {
    if (window.scrollY >= 40) setSticky(true);
    else setSticky(false);
  };

  useEffect(() => {
    window.addEventListener("scroll", handleStickyNavbar);
    return () => window.removeEventListener("scroll", handleStickyNavbar);
  }, []);

  const usePathName = usePathname();

  return (
    <>
      <div className={`left-0 top-0 z-[9999] w-full transition-all duration-300 ${
        sticky ? "fixed shadow-sticky backdrop-blur-sm" : "absolute"
      }`}>
        
        {/* --- TOP BAR --- */}
        <div className="bg-primary py-2 text-white text-[14px] sm:text-sm">
          <div className="container flex justify-center md:justify-between items-center">
            <div className="flex">
              <span className="text-center font-medium tracking-wide">
                Serving Northbrook & Surrounding Chicago Suburbs
              </span>
            </div>
            <div className="hidden md:flex gap-6 items-center">
              <span className="flex items-center gap-2 font-medium">🕒 Mon - Sat: 8:00 AM - 6:00 PM</span>
              <a href="tel:+12345678900" className="flex items-center gap-2 font-bold hover:underline">📞 (234) 567-8900</a>
            </div>
          </div>
        </div>

        {/* --- ОСНОВНОЕ МЕНЮ --- */}
        <header className="bg-white flex w-full items-center">
          <div className="container">
            <div className="relative flex items-center justify-between">
              
              <div className="w-40 md:w-60 shrink-0">
                <Link href="/" className="block py-2">
                  <Image src="/images/logo/logo.jpg" alt="logo" width={180} height={45} className="w-full" priority />
                </Link>
              </div>

              <div className="flex flex-1 items-center justify-end">
                <div className="flex lg:hidden mr-4">
                  <a href="tel:+18472307447" className="rounded-full bg-primary px-4 py-2 text-[12px] font-black uppercase text-white shadow-md active:scale-95 transition-all">Call Now</a>
                </div>

                <div className="flex items-center">
                  <button onClick={navbarToggleHandler} className="block lg:hidden p-2">
                    <span className={`relative my-[4px] block h-[2px] w-[22px] bg-black transition-all ${navbarOpen ? " top-[6px] rotate-45" : ""}`} />
                    <span className={`relative my-[4px] block h-[2px] w-[22px] bg-black transition-all ${navbarOpen ? "opacity-0" : ""}`} />
                    <span className={`relative my-[4px] block h-[2px] w-[22px] bg-black transition-all ${navbarOpen ? " top-[-6px] -rotate-45" : ""}`} />
                  </button>

                  <nav className={`navbar absolute right-0 top-full z-30 w-[280px] rounded border border-body-color/10 bg-white px-6 py-4 duration-300 lg:visible lg:static lg:w-auto lg:border-none lg:bg-transparent lg:p-0 lg:opacity-100 ${
                    navbarOpen ? "opacity-100 visible" : "invisible opacity-0"
                  }`}>
                    <ul className="block lg:flex lg:space-x-8">
                      {menuData.map((menuItem, index) => (
                        <li key={index} className="group relative">
                          {menuItem.path ? (
                            <Link
                              href={menuItem.path}
                              onClick={() => setNavbarOpen(false)} // Закрываем меню при клике на ссылку
                              className={`flex py-2 text-base font-bold lg:inline-flex lg:py-6 transition-colors ${
                                usePathName === menuItem.path ? "text-primary" : "text-dark hover:text-primary"
                              }`}
                            >
                              {menuItem.title}
                            </Link>
                          ) : (
                            <>
                              {/* 3. ОБРАБОТЧИК КЛИКА ДЛЯ МОБИЛЬНОГО ВЫПАДАЮЩЕГО СПИСКА */}
                              <p 
                                onClick={() => handleSubmenu(index)}
                                className="flex cursor-pointer items-center justify-between py-2 text-base font-bold text-dark group-hover:text-primary lg:inline-flex lg:py-6  lg:normal-case"
                              >
                                {menuItem.title}
                                <span className="pl-1">
                                  <svg className={`transition-transform duration-300 ${openIndex === index ? "rotate-180" : ""}`} width="15" height="14" viewBox="0 0 15 14"><path d="M7.81866 10.1827C7.64351 10.1827 7.46835 10.1155 7.33392 9.98106L2.40803 5.05518C2.13917 4.78632 2.13917 4.35083 2.40803 4.08198C2.67689 3.81312 3.11238 3.81312 3.38124 4.08198L7.81866 8.5194L12.2561 4.08198C12.5249 3.81312 12.9604 3.81312 13.2293 4.08198C13.4981 4.35083 13.4981 4.78632 13.2293 5.05518L8.3034 9.98106C8.16897 10.1155 7.99381 10.1827 7.81866 10.1827Z" fill="currentColor"/></svg>
                                </span>
                              </p>

                              {/* 4. МОБИЛЬНОЕ И ДЕСКТОПНОЕ МЕГА-МЕНЮ */}
                              <div className={`submenu relative left-0 top-full rounded-sm bg-white transition-all duration-300 lg:invisible lg:absolute lg:top-[110%] lg:flex lg:w-[600px] lg:p-8 lg:opacity-0 lg:shadow-2xl lg:group-hover:visible lg:group-hover:top-full lg:group-hover:opacity-100 lg:border-t-4 lg:border-primary ${
                                openIndex === index ? "block" : "hidden lg:hidden"
                              }`}>
                                 <div className="w-full flex flex-col lg:flex-row justify-between">
                                   <div className="w-full lg:w-[45%] text-left">
                                     <h3 className="mb-4 text-xs font-black uppercase text-primary border-b pb-2 mt-4 lg:mt-0">Residential</h3>
                                     {menuItem.residential?.map((item: any, i: number) => (
                                       <Link key={i} href={item.path} onClick={() => setNavbarOpen(false)} className="block mb-3 text-sm font-bold text-dark hover:text-primary">{item.title}</Link>
                                     ))}
                                   </div>
                                   <div className="hidden lg:block w-[1px] bg-stroke h-full mx-4"></div>
                                   <div className="w-full lg:w-[45%] text-left">
                                     <h3 className="mb-4 text-xs font-black uppercase text-primary border-b pb-2 mt-6 lg:mt-0">Commercial</h3>
                                     {menuItem.commercial?.map((item: any, i: number) => (
                                       <Link key={i} href={item.path} onClick={() => setNavbarOpen(false)} className="block mb-3 text-sm font-bold text-dark hover:text-primary">{item.title}</Link>
                                     ))}
                                   </div>
                                 </div>
                              </div>
                            </>
                          )}
                        </li>
                      ))}
                    </ul>
                  </nav>
                </div>

                <div className="hidden lg:flex items-center pl-10">
                  <Link href="/contact" className="rounded-full bg-primary px-7 py-3 text-base font-bold text-white shadow-btn hover:bg-opacity-90 transition whitespace-nowrap">Book Online</Link>
                </div>
              </div>
            </div>
          </div>
        </header>
      </div>
    </>
  );
};

export default Header;


