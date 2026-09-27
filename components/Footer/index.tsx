"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { openContactModal } from "@/lib/contactModal";
import { GOOGLE_BUSINESS_URL } from "@/components/Contact/contactData";
import { footerLinks } from "./footerData";

const Footer = () => {
  // Состояние для управления раскрытием списков на мобильных
  const [openSection, setOpenSection] = useState<string | null>(null);

  const toggleSection = (section: string) => {
    setOpenSection(openSection === section ? null : section);
  };

  return (
    <footer className="relative z-10 bg-[#1E232E] pt-0">
      {/* 1. Верхняя CTA плашка */}
      <div className="bg-primary py-4 md:py-3">
        <div className="container flex flex-wrap items-center justify-between gap-6">
          <h3 className="text-xl font-bold text-white md:text-xl">
            Ready to get started?
            <span className="mt-1 block font-sans text-lg font-normal normal-case tracking-normal text-white/90 sm:mt-0 sm:ml-4 sm:inline sm:text-xl">
              (224) 446-4506
            </span>
          </h3>
           <button
            onClick={openContactModal}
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
                  src="/images/logo/logo-white.webp"
                  alt="logo"
                  width={200}
                  height={50}
                  priority
                  className="h-auto w-full"
                />
              </Link>
              <div className="space-y-3 text-sm leading-relaxed text-white/70 mb-6">
                <p>1202 Williamsbury Dr,<br />Crystal Lake, IL 60012</p>
                <p className="font-bold text-white text-base">(224) 446-4506</p>
                <p className="italic">ecotouchservicecom@gmail.com</p>
              </div>

              <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-white/5 border border-white/10 px-3.5 py-1.5">
                <span className="text-primary">🏆</span>
                <span className="text-xs font-bold text-white/80">8+ Years, 5,000+ Jobs Completed</span>
              </div>

              {/* Социальные сети */}
              <div className="flex items-center gap-4">
                <a 
                  href="https://www.facebook.com/share/1Qwtd2W8FM/?mibextid=wwXIfr" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  aria-label="EcoTouch Service on Facebook"
                  className="text-white/70 hover:text-primary transition-colors duration-300"
                >
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" />
                  </svg>
                </a>
                <a
                  href="https://www.instagram.com/ecotouch_service?igsh=bDhpbWVucHdidjhu&utm_source=qr"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="EcoTouch Service on Instagram"
                  className="text-white/70 hover:text-primary transition-colors duration-300"
                >
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
                  </svg>
                </a>
                <a
                  href={GOOGLE_BUSINESS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Find us on Google / leave a review"
                  className="text-white/70 hover:text-primary transition-colors duration-300"
                >
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12.545 10.239v3.821h5.445c-.712 2.315-2.647 3.972-5.445 3.972a6.033 6.033 0 1 1 0-12.064c1.498 0 2.866.549 3.921 1.453l2.814-2.814A9.969 9.969 0 0 0 12.545 2C7.021 2 2.543 6.477 2.543 12s4.478 10 10.002 10c8.396 0 10.249-7.85 9.426-11.748l-9.426-.013z" />
                  </svg>
                </a>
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
                        <span className="text-base text-white/60 block">
                          {link.title}
                        </span>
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

        {/* Разработчик сайта */}
        <p className="mt-4 text-center md:text-left text-xs text-white/25">
          Site by{" "}
          <a
            href="https://nousframe.com"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-primary transition-colors"
          >
            nousframe.com
          </a>
        </p>
      </div>
    </footer>
  );
};

export default Footer;