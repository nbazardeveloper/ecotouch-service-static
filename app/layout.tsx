"use client";

import { useState } from "react";
import { Plus_Jakarta_Sans, Cormorant } from "next/font/google";
import { Providers } from "./providers";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import ScrollToTop from "@/components/ScrollToTop";
import ContactModal from "@/components/ContactModal/ContactModal";
import "node_modules/react-modal-video/css/modal-video.css";
import "../styles/index.css";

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
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          src={`https://maps.googleapis.com/maps/api/js?key=${process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY}&libraries=places`}
          async
          defer
        />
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