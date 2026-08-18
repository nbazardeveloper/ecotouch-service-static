"use client";

import { useState } from "react";
import { Providers } from "./providers";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import ContactModal from "@/components/ContactModal/ContactModal";
import HashScrollHandler from "@/components/Common/HashScrollHandler";

// Client-only shell: holds the contact-modal state and exposes
// window.openContactModal(). Split out of layout.tsx so that layout.tsx
// can be a server component and export `metadata` (needed for Next.js to
// generate a single, correct <title>/<meta description>/canonical/OG per
// page instead of the old hardcoded head tags that duplicated on every
// route).
export default function RootShell({
  children,
}: {
  children: React.ReactNode;
}) {
  const [isModalOpen, setIsModalOpen] = useState(false);

  if (typeof window !== "undefined") {
    window.openContactModal = () => setIsModalOpen(true);
  }

  return (
    <Providers>
      <HashScrollHandler />
      <Header />
      {children}
      <Footer />
      <ContactModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </Providers>
  );
}
