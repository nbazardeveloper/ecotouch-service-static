"use client";

import Image from "next/image";
import Link from "next/link";
import { footerLinks } from "./footerData";

const Footer = () => {
  return (
    <footer className="relative z-10 bg-[#1A1A1A] pt-0">
      {/* 1. Верхняя CTA плашка (как на референсе) */}
      <div className="bg-primary py-2 md:py-3">
        <div className="container flex flex-wrap items-center justify-between gap-6">
          <h3 className="text-2xl font-bold text-white md:text-xl">
            Ready to get started? <span className="ml-4 font-normal text-white/90">123-456-7890</span>
          </h3>
          <Link
            href="#contact"
            className="rounded-full bg-white px-9 py-4 text-base font-bold text-primary shadow-lg transition duration-300 hover:bg-gray-100"
          >
            Book Online
          </Link>
        </div>
      </div>

      <div className="container pt-16 pb-12">
        <div className="-mx-4 flex flex-wrap">
          {/* Инфо о компании и Лого */}
          <div className="w-full px-4 sm:w-1/2 md:w-1/2 lg:w-4/12 xl:w-3/12">
            <div className="mb-10 max-w-[270px]">
              <Link href="/" className="mb-8 inline-block">
                <Image
                  src="/images/logo/logo-white.png" // Сделай белую версию логотипа
                  alt="logo"
                  width={200}
                  height={50}
                />
              </Link>
              <div className="text-body-color-dark space-y-3 text-sm leading-relaxed text-white/70">
                <p>3605 Street Dr 110B<br />Northbrook, IL 60062</p>
                <p className="font-bold text-white">123-456-7890</p>
                <p>hello@ecotouchservice.com</p>
              </div>
              
              {/* Соцсети */}
             
            </div>
          </div>

          {/* Колонки со ссылками */}
          <div className="w-full px-4 sm:w-1/2 md:w-1/2 lg:w-2/12">
            <h4 className="mb-9 text-lg font-bold text-white uppercase tracking-wider underline underline-offset-8 decoration-primary decoration-2">
              Services
            </h4>
            <ul className="space-y-4">
              {footerLinks.services.map((link) => (
                <li key={link.title}>
                  <Link href={link.href} className="text-base text-white/60 transition hover:text-primary">
                    {link.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="w-full px-4 sm:w-1/2 md:w-1/2 lg:w-3/12">
            <h4 className="mb-9 text-lg font-bold text-white uppercase tracking-wider underline underline-offset-8 decoration-primary decoration-2">
              Locations
            </h4>
            <ul className="space-y-4">
              {footerLinks.locations.map((link) => (
                <li key={link.title}>
                  <Link href={link.href} className="text-base text-white/60 transition hover:text-primary">
                    {link.title}
                  </Link>
                </li>
              ))}
            </ul>
            <Link href="/locations" className="mt-6 inline-block text-sm font-bold text-primary hover:underline">
              View all 30 locations →
            </Link>
          </div>

          <div className="w-full px-4 sm:w-1/2 md:w-1/2 lg:w-2/12">
            <h4 className="mb-9 text-lg font-bold text-white uppercase tracking-wider underline underline-offset-8 decoration-primary decoration-2">
              Company
            </h4>
            <ul className="space-y-4">
              {footerLinks.company.map((link) => (
                <li key={link.title}>
                  <Link href={link.href} className="text-base text-white/60 transition hover:text-primary">
                    {link.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Копирайт */}
        <div className="mt-16 border-t border-white/10 pt-8 text-center">
          <p className="text-sm text-white/40">
            © {new Date().getFullYear()} EcoTouch Service. All rights reserved. Built with ❤️ for Chicago North Shore.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;