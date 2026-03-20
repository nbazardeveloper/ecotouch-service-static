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

  const mainItems = menuData.filter((item) => !item.isIcon);
  const iconItems = menuData.filter((item) => item.isIcon);

  return (
    <div
      className={`left-0 top-0 z-[9999] w-full transition-all duration-300 ${
        sticky ? "fixed shadow-lg" : "absolute"
      }`}
    >
      {/* ── ROW 1: TOP INFO BAR ── */}
      <div className="bg-primary py-2 text-white text-[13px]">
        <div className="container flex justify-center md:justify-between items-center">
          <span className="font-semibold tracking-wide text-center md:text-left">
            Eco Friendly exterior care for Surrounding Chicago and all Suburbs area
          </span>
          <div className="hidden md:flex gap-6 items-center">
            <span>🕒 Mon – Sat: 8:00 AM – 6:00 PM</span>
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
                  src="/images/logo/logo.png"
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
              className="text-white font-bold text-[22px] tracking-tight leading-none hover:text-primary transition-colors"
            >
              (224) 446-4506
            </a>
            <span className="text-white/40 text-[11px] tracking-widest uppercase">
              Mon – Sat 8am – 6pm
            </span>
          </div>

          {/* COL 3 — Buttons */}
          <div className="flex-1 flex items-center justify-end gap-3">

            {/* Desktop buttons */}
            <div className="hidden lg:flex items-center gap-3">
              <a
                href="tel:+12244464506"
                className="rounded-full border border-white/25 bg-transparent px-6 py-2.5 text-[13px] font-bold text-white hover:border-primary hover:text-primary btn-animate transition-colors"
              >
                Call Now
              </a>
              <button
                className="rounded-full bg-primary px-7 py-2.5 text-[13px] font-bold text-white hover:bg-white hover:text-primary btn-animate transition-colors"
                onClick={() => (window as any).openContactModal()}
              >
                Book Online
              </button>
            </div>

            {/* Mobile: Call Now + Hamburger */}
            <div className="flex items-center gap-3 lg:hidden">
              <a
                href="tel:+12244464506"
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
              <li key={index} className="group relative">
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
                    <div className="flex cursor-pointer items-center gap-1.5 py-4 px-5 text-[14px] font-medium tracking-wide text-white/80 hover:text-primary transition-colors border-b-2 border-transparent hover:border-primary group-hover:text-primary group-hover:border-primary">
                      {menuItem.title}
                      <svg className="w-3 h-3 transition-transform duration-300 group-hover:rotate-180" viewBox="0 0 15 14" fill="currentColor">
                        <path d="M7.81866 10.1827C7.64351 10.1827 7.46835 10.1155 7.33392 9.98106L2.40803 5.05518C2.13917 4.78632 2.13917 4.35083 2.40803 4.08198C2.67689 3.81312 3.11238 3.81312 3.38124 4.08198L7.81866 8.5194L12.2561 4.08198C12.5249 3.81312 12.9604 3.81312 13.2293 4.08198C13.4981 4.35083 13.4981 4.78632 13.2293 5.05518L8.3034 9.98106C8.16897 10.1155 7.99381 10.1827 7.81866 10.1827Z" />
                      </svg>
                    </div>

                    {menuItem.services && (
                      <div className="absolute invisible opacity-0 group-hover:visible group-hover:opacity-100 bg-white shadow-2xl border-t-4 border-primary top-full -left-10 p-10 w-[700px] rounded-b-xl transition-all duration-200 overflow-y-auto max-h-[75vh]">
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
              onClick={() => { setNavbarOpen(false); (window as any).openContactModal(); }}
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