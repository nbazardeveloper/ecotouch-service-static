"use client";

import { useState } from "react";
import Script from "next/script";
import { Plus_Jakarta_Sans, Cormorant } from "next/font/google";
import { Providers } from "./providers";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import ScrollToTop from "@/components/ScrollToTop";
import ContactModal from "@/components/ContactModal/ContactModal";

import SchemaMarkup from "@/components/SchemaMarkup";
import "../styles/index.css";

const GOOGLE_MAPS_API_KEY = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY;

const jakarta = Plus_Jakarta_Sans({ 
  subsets: ["latin"],
  variable: '--font-jakarta',
});

const cormorant = Cormorant({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-austin",
  display: "swap",
});

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [isModalOpen, setIsModalOpen] = useState(false);

  if (typeof window !== "undefined") {
    (window as any).openContactModal = () => setIsModalOpen(true);
  }

  return (
    <html lang="en" suppressHydrationWarning data-scroll-behavior="smooth">
      <head>
         {/* ── Canonical ─────────────────────────────────────────── */}
        <link rel="canonical" href="https://ecotouchservice.com/" />
 
        {/* ── Primary Meta ──────────────────────────────────────── */}
        <title>EcoTouch Service | Exterior Cleaning Chicago & Suburbs</title>
        <meta name="description" content="Professional eco-friendly exterior cleaning in Chicago & North Shore suburbs. Window cleaning, gutter services, pressure washing, soft washing & more. Licensed & insured. Free quote!" />
        <meta name="keywords" content="window cleaning Chicago, gutter cleaning Chicago, pressure washing Chicago, soft washing Chicago, exterior cleaning Chicago suburbs, eco-friendly cleaning" />
        <meta name="robots" content="index, follow" />
        <meta name="author" content="EcoTouch Service" />
 
        {/* ── Open Graph ────────────────────────────────────────── */}
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://ecotouchservice.com/" />
        <meta property="og:title" content="EcoTouch Service | Exterior Cleaning Chicago & Suburbs" />
        <meta property="og:description" content="Professional eco-friendly exterior cleaning in Chicago & North Shore suburbs. Window cleaning, gutter services, pressure washing & more. Free quote!" />
        <meta property="og:image" content="https://ecotouchservice.com/images/hero/cleaning-bg.jpg" />
        <meta property="og:locale" content="en_US" />
        <meta property="og:site_name" content="EcoTouch Service" />
 
        {/* ── Twitter Card ──────────────────────────────────────── */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="EcoTouch Service | Exterior Cleaning Chicago & Suburbs" />
        <meta name="twitter:description" content="Professional eco-friendly exterior cleaning in Chicago & North Shore. Free quote within 2 hours!" />
        <meta name="twitter:image" content="https://ecotouchservice.com/images/hero/cleaning-bg.jpg" />
         {/* ── Schema JSON-LD (компонент) ────────────────────────── */}
        <SchemaMarkup />

        {/* ── Google Maps (Places Autocomplete for address fields) ── */}
        {GOOGLE_MAPS_API_KEY && (
          <Script
            src={`https://maps.googleapis.com/maps/api/js?key=${GOOGLE_MAPS_API_KEY}&libraries=places&loading=async`}
            strategy="afterInteractive"
          />
        )}
      </head>
      <body className={`bg-[#FCFCFC] ${jakarta.variable} ${cormorant.variable} font-sans`}>
        <Providers>
          <Header />
          {children}
          <Footer />
          <ScrollToTop />
          <ContactModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
        </Providers>
      </body>
    </html>
  );
}