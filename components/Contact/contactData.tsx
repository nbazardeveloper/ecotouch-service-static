// Shared contact info used by the homepage "Get In Touch" section
// and the standalone /contact page — kept in one place to avoid
// duplicating the same markup/data in two files.

import type { JSX } from "react";

export const DIRECTIONS_URL =
  "https://www.google.com/maps/dir//1202+Williamsbury+Dr,+Crystal+Lake,+IL+60012/@42.2675872,-88.2780665,17z/data=!4m17!1m8!3m7!1s0x880f73a8aba97cdd:0x5e8d1e3788ed95af!2s1202+Williamsbury+Dr,+Crystal+Lake,+IL+60012!3b1!8m2!3d42.2675872!4d-88.2754916!16s%2Fg%2F11t4x79ck1!4m7!1m0!1m5!1m1!1s0x880f73a8aba97cdd:0x5e8d1e3788ed95af!2m2!1d-88.2754916!2d42.2675872?authuser=0&entry=ttu";

// Public link to the EcoTouch Service Google Maps listing (business
// profile — reviews, photos, hours). Used for "Find us on Google" /
// "See our reviews" links across the site. Unlike a personal Google Ads
// dashboard URL, this one is public and safe to link from the site —
// anyone can open it, logged in or not.
export const GOOGLE_BUSINESS_URL =
  "https://www.google.com/maps/place/EcoTouch+Service/@42.2675911,-88.2780719,956m/data=!3m1!1e3!4m8!3m7!1s0x281ee8faf8855dfd:0x39336087ea18d7a9!8m2!3d42.2675872!4d-88.2754916!9m1!1b1!16s%2Fg%2F11z2v_g2pk";

export type ContactItem = {
  icon: JSX.Element;
  label: string;
  value: string;
  href: string | null;
  extra?: JSX.Element;
};

export const contactItems: ContactItem[] = [
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.81 19.79 19.79 0 01.01 1.18 2 2 0 012 0h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.09 7.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z" />
      </svg>
    ),
    label: "Phone",
    value: "(224) 446-4506",
    href: "tel:+12244464506",
  },
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
        <polyline points="22,6 12,13 2,6" />
      </svg>
    ),
    label: "Email",
    value: "ecotouchservicecom@gmail.com",
    href: "mailto:ecotouchservicecom@gmail.com",
  },
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" />
        <circle cx="12" cy="10" r="3" />
      </svg>
    ),
    label: "Address",
    value: "1202 Williamsbury Dr, Crystal Lake, IL 60012",
    href: null,
    extra: (
      <a
        href={DIRECTIONS_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-1 inline-flex items-center gap-1 text-xs font-bold text-primary hover:opacity-80 transition-opacity"
      >
        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
          <path d="M12 2L4.5 20.29l.71.71L12 18l6.79 3 .71-.71z" />
        </svg>
        Get Directions
      </a>
    ),
  },
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10" />
        <polyline points="12 6 12 12 16 14" />
      </svg>
    ),
    label: "Working Hours",
    value: "Mon – Sat: 8:00 AM – 7:00 PM",
    href: null,
  },
];
