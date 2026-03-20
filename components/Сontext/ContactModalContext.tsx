"use client";
import { createContext, useContext, useState } from "react";
import ContactModal from "@/components/ContactModal/ContactModal";

const ContactModalContext = createContext<{
  openModal: (program?: string) => void;
}>({ openModal: () => {} });

export const useContactModal = () => useContext(ContactModalContext);

export const ContactModalProvider = ({ children }: { children: React.ReactNode }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [program, setProgram] = useState("");

  const openModal = (program = "") => {
    setProgram(program);
    setIsOpen(true);
  };

  return (
    <ContactModalContext.Provider value={{ openModal }}>
      {children}
      <ContactModal isOpen={isOpen} onClose={() => setIsOpen(false)} loyaltyProgram={program} />
    </ContactModalContext.Provider>
  );
};