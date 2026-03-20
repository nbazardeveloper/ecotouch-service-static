"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { footerLinks } from "./footerData";

const Footer = () => {
  // Состояние для управления раскрытием списков на мобильных
  const [openSection, setOpenSection] = useState<string | null>(null);

  const toggleSection = (section: string) => {
    setOpenSection(openSection === section ? null : section);
  };

  return (
    <footer className="relative z-10 bg-[#1A1A1A] pt-0">
      {/* 1. Верхняя CTA плашка */}
      <div className="bg-primary py-4 md:py-3">
        <div className="container flex flex-wrap items-center justify-between gap-6">
          <h3 className="text-xl font-bold text-white md:text-xl">
            Ready to get started? <span className="ml-4 font-normal text-white/90">(224) 446-4506</span>
          </h3>
           <button
            onClick={() => (window as any).openContactModal()}
            className="rounded-full bg-white px-9 py-4 text-base font-bold text-primary shadow-lg btn-animate hover:bg-gray-100 transition-all duration-300"
          >
            Book Online Now
          </button>
        
        </div>
      </div>

      <div className="container pt-16 pb-12">
        <div className="-mx-4 flex flex-wrap">
          
          {/* Инфо о компании и Лого */}
          <div className="w-full px-4 mb-10 lg:w-4/12 xl:w-3/12 lg:mb-0">
            <div className="max-w-[270px]">
              <Link href="/" className="mb-8 inline-block">
                <Image
                  src="/images/logo/logo-white.png" 
                  alt="logo"
                  width={200}
                  height={50}
                  priority
                />
              </Link>
              <div className="space-y-3 text-sm leading-relaxed text-white/70">
                <p>1202 Williamsbury Dr,<br />Crystal Lake, IL 60012</p>
                <p className="font-bold text-white text-base">(224) 446-4506</p>
                <p className="italic">ecotouchservicecom@gmail.com</p>
              </div>
            </div>
          </div>

          {/* Колонки со ссылками */}
          <div className="w-full px-4 lg:w-8/12">
            <div className="flex flex-wrap lg:flex-nowrap justify-between">
              
              {/* Services Section */}
              <div className="w-full lg:w-1/3 mb-2 lg:mb-0 border-b border-white/5 lg:border-none">
                <button 
                  onClick={() => toggleSection('services')}
                  className="flex w-full items-center justify-between py-4 lg:cursor-default lg:py-0 lg:block text-left outline-none"
                >
                  <h4 className="text-lg font-bold text-white uppercase tracking-wider lg:mb-8 lg:leading-none">
                    Services
                    <span className="hidden lg:block mt-4 h-0.5 w-12 bg-primary"></span>
                  </h4>
                  <span className={`text-white transition-transform duration-300 lg:hidden ${openSection === 'services' ? "rotate-45" : ""}`}>
                    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <line x1="10" y1="5" x2="10" y2="15"></line>
                      <line x1="5" y1="10" x2="15" y2="10"></line>
                    </svg>
                  </span>
                </button>
                <ul className={`space-y-4 overflow-hidden transition-all duration-500 ease-in-out lg:max-h-none lg:opacity-100 ${
                  openSection === 'services' ? "max-h-[500px] opacity-100 pb-6" : "max-h-0 opacity-0 lg:block"
                }`}>
                  {footerLinks.services.map((link) => (
                    <li key={link.title}>
                      <Link href={link.href} className="text-base text-white/60 transition-all hover:text-primary hover:pl-1 block duration-300">
                        {link.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Locations Section */}
              <div className="w-full lg:w-1/3 mb-2 lg:mb-0 border-b border-white/5 lg:border-none lg:px-4">
                <button 
                  onClick={() => toggleSection('locations')}
                  className="flex w-full items-center justify-between py-4 lg:cursor-default lg:py-0 lg:block text-left outline-none"
                >
                  <h4 className="text-lg font-bold text-white uppercase tracking-wider lg:mb-8 lg:leading-none">
                    Locations
                    <span className="hidden lg:block mt-4 h-0.5 w-12 bg-primary"></span>
                  </h4>
                  <span className={`text-white transition-transform duration-300 lg:hidden ${openSection === 'locations' ? "rotate-45" : ""}`}>
                    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <line x1="10" y1="5" x2="10" y2="15"></line>
                      <line x1="5" y1="10" x2="15" y2="10"></line>
                    </svg>
                  </span>
                </button>
                <div className={`overflow-hidden transition-all duration-500 ease-in-out lg:max-h-none lg:opacity-100 ${
                  openSection === 'locations' ? "max-h-[600px] opacity-100 pb-6" : "max-h-0 opacity-0 lg:block"
                }`}>
                  <ul className="space-y-4">
                    {footerLinks.locations.map((link) => (
                      <li key={link.title}>
                        <Link href={link.href} className="text-base text-white/60 transition-all hover:text-primary hover:pl-1 block duration-300">
                          {link.title}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Company Section */}
              <div className="w-full lg:w-1/3 mb-2 lg:mb-0 lg:border-none lg:pl-8">
                <button 
                  onClick={() => toggleSection('company')}
                  className="flex w-full items-center justify-between py-4 lg:cursor-default lg:py-0 lg:block text-left outline-none"
                >
                  <h4 className="text-lg font-bold text-white uppercase tracking-wider lg:mb-8 lg:leading-none">
                    Company
                    <span className="hidden lg:block mt-4 h-0.5 w-12 bg-primary"></span>
                  </h4>
                  <span className={`text-white transition-transform duration-300 lg:hidden ${openSection === 'company' ? "rotate-45" : ""}`}>
                    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <line x1="10" y1="5" x2="10" y2="15"></line>
                      <line x1="5" y1="10" x2="15" y2="10"></line>
                    </svg>
                  </span>
                </button>
                <ul className={`space-y-4 overflow-hidden transition-all duration-500 ease-in-out lg:max-h-none lg:opacity-100 ${
                  openSection === 'company' ? "max-h-[500px] opacity-100 pb-6" : "max-h-0 opacity-0 lg:block"
                }`}>
                  {footerLinks.company.map((link) => (
                    <li key={link.title}>
                      <Link href={link.href} className="text-base text-white/60 transition-all hover:text-primary hover:pl-1 block duration-300">
                        {link.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

            </div>
          </div>
        </div>

        {/* Копирайт */}
        <div className="mt-16 border-t border-white/10 pt-8 text-center md:text-left flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-white/40">
            © {new Date().getFullYear()} EcoTouch Service. All rights reserved. Serving Chicago & Chicago Suburbs.
          </p>
          <div className="flex gap-6 text-sm text-white/40">
             <Link href="/privacy-policy" className="hover:text-primary transition-colors">Privacy Policy</Link>
             <Link href="/terms-of-use" className="hover:text-primary transition-colors">Terms of Use</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;