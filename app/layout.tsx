import type { Metadata } from "next";
import Script from "next/script";
import { Plus_Jakarta_Sans } from "next/font/google";
import localFont from "next/font/local";
import SchemaMarkup from "@/components/SchemaMarkup";
import RootShell from "./RootShell";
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

// ── Default / fallback metadata ───────────────────────────────────────
// This is the site-wide default. Any page that exports its own `metadata`
// (title, description, alternates.canonical, etc.) overrides these fields
// for that route — Next.js merges page metadata over layout metadata, it
// does not duplicate it. Previously this same content was hardcoded as
// raw <title>/<meta>/<link> tags in the JSX below AND most pages also had
// their own `export const metadata`, so every route shipped two <title>,
// two <meta name="description">, two <link rel="canonical"> etc. — which
// is exactly what caused Google Search Console to flag pages (e.g.
// /gallery/) as "duplicate, canonical not selected by user."
export const metadata: Metadata = {
  metadataBase: new URL("https://ecotouchservice.com"),
  title: "EcoTouch Service | Exterior Cleaning Chicago & Suburbs",
  description:
    "Professional eco-friendly exterior cleaning in Chicago & North Shore suburbs. Window cleaning, gutter services, pressure washing, soft washing & more. Licensed & insured. Free quote!",
  keywords:
    "window cleaning Chicago, gutter cleaning Chicago, pressure washing Chicago, soft washing Chicago, exterior cleaning Chicago suburbs, eco-friendly cleaning",
  authors: [{ name: "EcoTouch Service" }],
  icons: { icon: "/images/favicon.ico" },
  robots: { index: true, follow: true },
  alternates: { canonical: "https://ecotouchservice.com/" },
  openGraph: {
    type: "website",
    url: "https://ecotouchservice.com/",
    title: "EcoTouch Service | Exterior Cleaning Chicago & Suburbs",
    description:
      "Professional eco-friendly exterior cleaning in Chicago & North Shore suburbs. Window cleaning, gutter services, pressure washing & more. Free quote!",
    images: ["https://ecotouchservice.com/images/hero/cleaning-bg.webp"],
    locale: "en_US",
    siteName: "EcoTouch Service",
  },
  twitter: {
    card: "summary_large_image",
    title: "EcoTouch Service | Exterior Cleaning Chicago & Suburbs",
    description:
      "Professional eco-friendly exterior cleaning in Chicago & North Shore. Free quote within 2 hours!",
    images: ["https://ecotouchservice.com/images/hero/cleaning-bg.webp"],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning data-scroll-behavior="smooth">
      <head>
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
        <RootShell>{children}</RootShell>
      </body>
    </html>
  );
}
