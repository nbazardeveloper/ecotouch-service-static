"use client";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { openContactModal } from "@/lib/contactModal";
import { trackPhoneClick } from "@/lib/gtagEvents";
import menuData from "./menuData";

// Rotating promos for the top info bar — pulled from the real offers in
// components/Pricing/pricingData.ts, condensed to one punchy line each.
const TOP_BAR_PROMOS = [
  "🎉 25% OFF Your First Service — New Customers Only",
  "👥 Book With a Neighbor — Save Up to 25%",
  "🏡 Home Care Club — Up to 20% OFF Every Visit",
  "🪟 Book House Washing — Get 50% OFF Window Cleaning",
];

const PROMO_ROTATE_MS = 3800;

const Header = () => {
  const [navbarOpen, setNavbarOpen] = useState(false);
  const [sticky, setSticky] = useState(false);
  const [openIndex, setOpenIndex] = useState(-1);
  const [promoIndex, setPromoIndex] = useState(0);
  const usePathName = usePathname();

  useEffect(() => {
    const handleSticky = () => setSticky(window.scrollY >= 40);
    window.addEventListener("scroll", handleSticky);
    return () => window.removeEventListener("scroll", handleSticky);
  }, []);

  useEffect(() => {
    setOpenIndex(-1);
  }, [usePathName]);

  // Touch screens have no hover, so the desktop mega menu opens on tap and
  // closes on a tap anywhere else.
  useEffect(() => {
    if (openIndex === -1) return;
    const handleOutsideTap = (e: PointerEvent) => {
      if (!(e.target as Element).closest?.("[data-nav-menu]")) setOpenIndex(-1);
    };
    document.addEventListener("pointerdown", handleOutsideTap);
    return () => document.removeEventListener("pointerdown", handleOutsideTap);
  }, [openIndex]);

  useEffect(() => {
    const id = setInterval(() => {
      setPromoIndex((i) => (i + 1) % TOP_BAR_PROMOS.length);
    }, PROMO_ROTATE_MS);
    return () => clearInterval(id);
  }, []);

  const mainItems = menuData.filter((item) => !item.isIcon);
  const iconItems = menuData.filter((item) => item.isIcon);

  return (
    <div
      id="site-header"
      className={`left-0 top-0 z-[9999] w-full transition-all duration-300 ${
        sticky ? "fixed shadow-lg" : "absolute"
      }`}
    >
    {/* ── ROW 1: TOP INFO BAR ── */}
      <div className="bg-primary py-2 text-white text-[13px]">
        <div className="container flex justify-center md:justify-between items-center">
          <div className="relative h-[18px] w-full max-w-[420px] overflow-hidden md:w-auto">
            <AnimatePresence mode="wait">
              <motion.span
                key={promoIndex}
                initial={{ y: 14, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -14, opacity: 0 }}
                transition={{ duration: 0.4, ease: "easeOut" }}
                className="absolute inset-x-0 block font-semibold tracking-wide text-center md:text-left"
              >
                {TOP_BAR_PROMOS[promoIndex]}
              </motion.span>
            </AnimatePresence>
          </div>
          <div className="hidden md:flex gap-6 items-center">
            <span>🕒 Mon – Sat: 8:00 AM – 7:00 PM</span>
            <div className="flex items-center gap-3 border-l border-white/30 pl-6">
              <a
                href="https://www.facebook.com/ecotouchservice"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="text-white/80 hover:text-white transition-colors"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                </svg>
              </a>
              <a
                href="https://www.instagram.com/ecotouchservice"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="text-white/80 hover:text-white transition-colors"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                </svg>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* ── ROW 2: LOGO BAR ── */}
      <div className="bg-[#1E232E]">
        <div className="container flex items-center py-4 gap-4">

          {/* COL 1 — Logo */}
          <div className="flex-1 flex items-center">
            <div className="w-36 md:w-48 shrink-0">
              <Link href="/">
                <Image
                  src="/images/logo/logo.webp"
                  alt="logo"
                  width={200}
                  height={50}
                  priority
                  className="w-full h-auto"
                />
              </Link>
            </div>
          </div>

          {/* COL 2 — Phone centered (desktop only) */}
          <div className="hidden lg:flex flex-1 flex-col items-center gap-1">
            <span className="bg-primary text-white text-[10px] font-bold tracking-[0.08em] uppercase px-3 py-1 rounded">
              Free Quote
            </span>
            <a
              href="tel:+12244464506"
              onClick={trackPhoneClick}
              className="text-white font-bold text-[22px] tracking-tight leading-none hover:text-primary transition-colors"
            >
              (224) 446-4506
            </a>
            <span className="text-white/40 text-[11px] tracking-widest uppercase">
              Mon – Sat 8am – 7pm
            </span>
          </div>

          {/* COL 3 — Buttons */}
          <div className="flex-1 flex items-center justify-end gap-3">

            {/* Desktop buttons */}
            <div className="hidden lg:flex items-center gap-3">
              <a
                href="tel:+12244464506"
                onClick={trackPhoneClick}
                className="rounded-full border border-white/25 bg-transparent px-6 py-2.5 text-[13px] font-bold text-white hover:border-primary hover:text-primary btn-animate transition-colors"
              >
                Call Now
              </a>
              <button
                className="rounded-full bg-primary px-7 py-2.5 text-[13px] font-bold text-white hover:bg-white hover:text-primary btn-animate transition-colors"
                onClick={openContactModal}
              >
                Book Online
              </button>
            </div>

            {/* Mobile: Call Now + Hamburger */}
            <div className="flex items-center gap-3 lg:hidden">
              <a
                href="tel:+12244464506"
                onClick={trackPhoneClick}
                className="rounded-full bg-primary px-5 py-2.5 text-[13px] font-black text-white shadow-md btn-animate"
              >
                Call Now
              </a>
              <button
                onClick={() => setNavbarOpen(!navbarOpen)}
                className="p-2 outline-none"
                aria-label="Toggle Menu"
              >
                <span className={`relative my-1.5 block h-0.5 w-6 bg-white transition-all duration-300 ${navbarOpen ? "top-[8px] rotate-45" : ""}`} />
                <span className={`relative my-1.5 block h-0.5 w-6 bg-white transition-all duration-300 ${navbarOpen ? "opacity-0" : ""}`} />
                <span className={`relative my-1.5 block h-0.5 w-6 bg-white transition-all duration-300 ${navbarOpen ? "-top-[8px] -rotate-45" : ""}`} />
              </button>
            </div>

          </div>
        </div>
      </div>

      {/* ── ROW 3: DESKTOP NAV STRIP ── */}
      <div className="hidden lg:block bg-[#1E232E] border-t border-white/10">
        <div className="container flex items-center justify-between">
          <ul className="flex">
            {mainItems.map((menuItem, index) => (
              <li key={index} data-nav-menu className="group relative" onMouseLeave={() => setOpenIndex(-1)}>
                {menuItem.path ? (
                  <Link
                    href={menuItem.path}
                    className={`flex items-center py-4 px-5 text-[14px] font-medium tracking-wide transition-colors border-b-2 ${
                      usePathName === menuItem.path
                        ? "text-primary border-primary"
                        : "text-white/80 hover:text-primary border-transparent hover:border-primary"
                    }`}
                  >
                    {menuItem.title}
                  </Link>
                ) : (
                  <>
                    <div
                      role="button"
                      aria-expanded={openIndex === index}
                      onClick={() => setOpenIndex(openIndex === index ? -1 : index)}
                      className={`flex cursor-pointer items-center gap-1.5 py-4 px-5 text-[14px] font-medium tracking-wide text-white/80 hover:text-primary transition-colors border-b-2 border-transparent hover:border-primary group-hover:text-primary group-hover:border-primary ${
                        openIndex === index ? "text-primary! border-primary!" : ""
                      }`}
                    >
                      {menuItem.title}
                      <svg className={`w-3 h-3 transition-transform duration-300 group-hover:rotate-180 ${openIndex === index ? "rotate-180" : ""}`} viewBox="0 0 15 14" fill="currentColor">
                        <path d="M7.81866 10.1827C7.64351 10.1827 7.46835 10.1155 7.33392 9.98106L2.40803 5.05518C2.13917 4.78632 2.13917 4.35083 2.40803 4.08198C2.67689 3.81312 3.11238 3.81312 3.38124 4.08198L7.81866 8.5194L12.2561 4.08198C12.5249 3.81312 12.9604 3.81312 13.2293 4.08198C13.4981 4.35083 13.4981 4.78632 13.2293 5.05518L8.3034 9.98106C8.16897 10.1155 7.99381 10.1827 7.81866 10.1827Z" />
                      </svg>
                    </div>

                    {menuItem.services && (
                      <div
                        onClick={() => setOpenIndex(-1)}
                        className={`absolute group-hover:visible group-hover:opacity-100 bg-white shadow-2xl border-t-4 border-primary top-full -left-10 p-10 w-[700px] rounded-b-xl transition-all duration-200 overflow-y-auto max-h-[75vh] ${
                          openIndex === index ? "visible opacity-100" : "invisible opacity-0"
                        }`}
                      >
                        <div className="flex gap-x-12">
                          <div className="flex flex-col gap-y-5 flex-1">
                            {menuItem.services
                              .filter((_: any, i: number) => i % 2 === 0)
                              .map((svc: any, i: number) => (
                                <div key={i}>
                                  <Link href={svc.path} className="text-[15px] font-semibold text-dark hover:text-primary transition-colors block leading-tight">
                                    {svc.title}
                                  </Link>
                                  {svc.sub && svc.sub.length > 0 && (
                                    <div className="mt-2 flex flex-col gap-1.5 pl-3 border-l-2 border-gray-100">
                                      {svc.sub.map((s: any, idx: number) => (
                                        <Link key={idx} href={s.path} className="text-[13px] text-body-color hover:text-primary transition-colors">
                                          {s.title}
                                        </Link>
                                      ))}
                                    </div>
                                  )}
                                </div>
                              ))}
                          </div>
                          <div className="flex flex-col gap-y-5 flex-1 border-l border-gray-100 pl-12">
                            {menuItem.services
                              .filter((_: any, i: number) => i % 2 !== 0)
                              .map((svc: any, i: number) => (
                                <div key={i}>
                                  <Link href={svc.path} className="text-[15px] font-semibold text-dark hover:text-primary transition-colors block leading-tight">
                                    {svc.title}
                                  </Link>
                                  {svc.sub && svc.sub.length > 0 && (
                                    <div className="mt-2 flex flex-col gap-1.5 pl-3 border-l-2 border-gray-100">
                                      {svc.sub.map((s: any, idx: number) => (
                                        <Link key={idx} href={s.path} className="text-[13px] text-body-color hover:text-primary transition-colors">
                                          {s.title}
                                        </Link>
                                      ))}
                                    </div>
                                  )}
                                </div>
                              ))}
                          </div>
                        </div>
                      </div>
                    )}
                  </>
                )}
              </li>
            ))}
          </ul>

          <div className="flex items-center divide-x divide-white/10">
            {iconItems.map((item, index) => (
              <Link
                key={index}
                href={item.path}
                className="flex flex-col items-center gap-1 px-5 py-3.5 text-white/70 hover:text-primary transition-colors group"
              >
                <span className="text-white/60 group-hover:text-primary transition-colors">
                  {item.icon}
                </span>
                <span className="text-[11px] font-semibold tracking-wider uppercase">
                  {item.title}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* ── MOBILE NAV DROPDOWN ── */}
      <nav
        data-nav-menu
        className={`lg:hidden absolute top-full left-0 w-full bg-[#1E232E] transition-all duration-300 overflow-y-auto max-h-[85vh] ${
          navbarOpen ? "opacity-100 visible" : "invisible opacity-0 pointer-events-none"
        }`}
      >
        <ul className="py-2">
          {mainItems.map((menuItem, index) => (
            <li key={index}>
              {menuItem.path ? (
                <Link
                  href={menuItem.path}
                  onClick={() => setNavbarOpen(false)}
                  className={`flex py-3.5 px-6 text-[14px] font-medium border-b border-white/5 transition-colors ${
                    usePathName === menuItem.path ? "text-primary" : "text-white/80 hover:text-primary"
                  }`}
                >
                  {menuItem.title}
                </Link>
              ) : (
                <>
                  <div
                    onClick={() => setOpenIndex(openIndex === index ? -1 : index)}
                    className="flex cursor-pointer items-center justify-between py-3.5 px-6 text-[14px] font-medium text-white/80 hover:text-primary border-b border-white/5"
                  >
                    {menuItem.title}
                    <span className={`transition-transform duration-300 ${openIndex === index ? "rotate-180" : ""}`}>
                      <svg width="12" height="12" viewBox="0 0 15 14" fill="currentColor">
                        <path d="M7.81866 10.1827C7.64351 10.1827 7.46835 10.1155 7.33392 9.98106L2.40803 5.05518C2.13917 4.78632 2.13917 4.35083 2.40803 4.08198C2.67689 3.81312 3.11238 3.81312 3.38124 4.08198L7.81866 8.5194L12.2561 4.08198C12.5249 3.81312 12.9604 3.81312 13.2293 4.08198C13.4981 4.35083 13.4981 4.78632 13.2293 5.05518L8.3034 9.98106C8.16897 10.1155 7.99381 10.1827 7.81866 10.1827Z" />
                      </svg>
                    </span>
                  </div>

                  {openIndex === index && menuItem.services && (
                    <div className="bg-[#171C28] px-6 py-4 border-b border-white/5">
                      {menuItem.services.map((svc: any, i: number) => (
                        <div key={i} className="mb-4">
                          <Link
                            href={svc.path}
                            onClick={() => setNavbarOpen(false)}
                            className="text-[14px] font-semibold text-white/90 hover:text-primary block py-1 transition-colors"
                          >
                            {svc.title}
                          </Link>
                          {svc.sub && svc.sub.length > 0 && (
                            <div className="pl-3 border-l-2 border-white/10 mt-1 flex flex-col gap-1">
                              {svc.sub.map((s: any, idx: number) => (
                                <Link
                                  key={idx}
                                  href={s.path}
                                  onClick={() => setNavbarOpen(false)}
                                  className="text-[12px] text-white/50 hover:text-primary block py-0.5 transition-colors"
                                >
                                  {s.title}
                                </Link>
                              ))}
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  )}
                </>
              )}
            </li>
          ))}

          {/* Book Online — мобильная кнопка */}
          <li className="px-6 py-4 border-b border-white/5">
            <button
              onClick={() => { setNavbarOpen(false); openContactModal(); }}
              className="w-full rounded-full bg-primary py-3 text-[14px] font-bold text-white text-center"
            >
              Book Online
            </button>
          </li>

          {/* Icon items on mobile */}
          <li className="border-t border-white/10 mt-2">
            <div className="flex justify-around py-3 px-4">
              {iconItems.map((item, index) => (
                <Link
                  key={index}
                  href={item.path}
                  onClick={() => setNavbarOpen(false)}
                  className="flex flex-col items-center gap-1.5 px-4 py-2 text-white/70 hover:text-primary transition-colors"
                >
                  <span>{item.icon}</span>
                  <span className="text-[11px] font-semibold tracking-wide uppercase">
                    {item.title}
                  </span>
                </Link>
              ))}
            </div>
          </li>
        </ul>
      </nav>
    </div>
  );
};

export default Header;