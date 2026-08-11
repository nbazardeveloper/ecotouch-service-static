"use client";

import { useState } from "react";
import Script from "next/script";
import { Plus_Jakarta_Sans } from "next/font/google";
import localFont from "next/font/local";
import { Providers } from "./providers";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import ContactModal from "@/components/ContactModal/ContactModal";
import HashScrollHandler from "@/components/Common/HashScrollHandler";

import SchemaMarkup from "@/components/SchemaMarkup";
import "../styles/index.css";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: '--font-jakarta',
});

// Self-hosted instead of next/font/google: the Google Fonts CDN URLs that
// next/font/google had pinned for Cormorant went stale (404 at build time —
// Google rotated the file hashes), which broke every Railway build with
// "Module not found" once the build cache was empty. Self-hosting removes
// the network dependency at build time entirely. File is the variable-font
// woff2 that Google's own CSS API currently serves for weights 400–700,
// latin subset (matches what the site actually uses).
const cormorant = localFont({
  src: "../public/fonts/cormorant/cormorant-variable.woff2",
  weight: "400 700",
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
    window.openContactModal = () => setIsModalOpen(true);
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
        <meta property="og:image" content="https://ecotouchservice.com/images/hero/cleaning-bg.webp" />
        <meta property="og:locale" content="en_US" />
        <meta property="og:site_name" content="EcoTouch Service" />
 
        {/* ── Twitter Card ──────────────────────────────────────── */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="EcoTouch Service | Exterior Cleaning Chicago & Suburbs" />
        <meta name="twitter:description" content="Professional eco-friendly exterior cleaning in Chicago & North Shore. Free quote within 2 hours!" />
        <meta name="twitter:image" content="https://ecotouchservice.com/images/hero/cleaning-bg.webp" />
         {/* ── Schema JSON-LD (компонент) ────────────────────────── */}
        <SchemaMarkup />
      </head>
      <body className={`bg-[#FCFCFC] ${jakarta.variable} ${cormorant.variable} font-sans`}>
        {/* ── Consent Mode defaults ────────────────────────────────
            Cookie banner removed on request. Since visitors are no
            longer asked, defaults are set to 'granted' so Google Ads /
            Analytics tracking (gclid capture, conversions, remarketing)
            keeps working fully instead of silently degrading to
            Google's "modeled" (denied) measurement forever.
            NOTE: this assumes US-only traffic under CCPA, which — unlike
            GDPR — doesn't require an opt-in banner before setting
            analytics/ad cookies. If you ever run EU traffic or want to
            be safe either way, put the banner back and revert this to
            'denied' + wait_for_update. */}
        <Script id="consent-default" strategy="beforeInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('consent', 'default', {
              'ad_storage': 'granted',
              'ad_user_data': 'granted',
              'ad_personalization': 'granted',
              'analytics_storage': 'granted'
            });
          `}
        </Script>
        {/* ── Google Ads + Analytics Tag (gtag.js) ──────────────── */}
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=AW-18312346180"
          strategy="afterInteractive"
        />
        <Script id="google-ads-gtag" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'AW-18312346180');
            gtag('config', 'G-ZT1QMN4WFJ');
          `}
        </Script>
        {/* ── Capture gclid from Google Ads clicks ──────────────── */}
        {/* Saves gclid (+ click timestamp) from the URL into localStorage
            and a cookie for 90 days, so it survives across pages and can
            later be attached to the quote form / lead payload for
            offline conversion import in Google Ads. */}
        <Script id="gclid-capture" strategy="afterInteractive">
          {`
            (function () {
              try {
                var params = new URLSearchParams(window.location.search);
                var gclid = params.get('gclid');
                if (gclid) {
                  var payload = JSON.stringify({ gclid: gclid, ts: Date.now() });
                  localStorage.setItem('ecotouch_gclid', payload);
                  var maxAge = 60 * 60 * 24 * 90; // 90 days
                  document.cookie = 'ecotouch_gclid=' + encodeURIComponent(gclid) + '; path=/; max-age=' + maxAge + '; SameSite=Lax';
                }
              } catch (e) {
                // localStorage/cookies unavailable (privacy mode etc.) — fail silently
              }
            })();
          `}
        </Script>
        <Providers>
          <HashScrollHandler />
          <Header />
          {children}
          <Footer />
          <ContactModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
        </Providers>
      </body>
    </html>
  );
}