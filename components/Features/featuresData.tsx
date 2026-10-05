import Image from "next/image";
import { Feature } from "@/types/feature";

export type ServiceFeature = Omit<Feature, "category"> & { path?: string };

export const featuresData: ServiceFeature[] = [
  {
    id: 1,
    icon: (
      <Image src="/images/services/windowcleaning.webp" alt="Window Cleaning" width={64} height={64} className="h-16 w-16 object-contain" />
    ),
    title: "Window Washing Service",
    paragraph:
      "Professional streak-free cleaning for all types of glass surfaces, ensuring maximum clarity and a spotless finish every time.",
    path: "/services/window-cleaning",
  },
  {
    id: 2,
    icon: (
      <Image src="/images/services/guttercleaning.webp" alt="Gutter Services" width={64} height={64} className="h-16 w-16 object-contain" />
    ),
    title: "Gutter Cleaning Service",
    paragraph:
      "Complete debris removal, downspout flushing, and gutter inspection to protect your home's foundation and prevent water damage.",
    path: "/services/gutter-services",
  },
  {
    id: 3,
    icon: (
      <Image src="/images/services/pressurewashing.webp" alt="Pressure & Soft Washing" width={64} height={64} className="h-16 w-16 object-contain" />
    ),
    title: "Power Wash and Soft Washing Service",
    paragraph:
      "High-pressure deep cleaning for driveways and patios, plus gentle low-pressure soft washing for delicate siding and roofs.",
    path: "/services/pressure-soft-washing",
  },
  {
    id: 4,
    icon: (
      <Image src="/images/services/deckstaining.webp" alt="Deck & Fence Maintenance" width={64} height={64} className="h-16 w-16 object-contain" />
    ),
    title: "Deck & Fence Restoration Service",
    paragraph:
      "Premium cleaning, staining, and sealing to restore and protect your outdoor wooden decks, fences, and pergolas.",
    path: "/services/deck-fence-maintenance",
  },
  {
    id: 5,
    icon: (
      <Image src="/images/services/graffitiremoval.webp" alt="Graffiti Removal" width={64} height={64} className="h-16 w-16 object-contain" />
    ),
    title: "Graffiti Removal Service",
    paragraph:
      "Fast and safe removal of unwanted graffiti from any exterior surface without damage to the underlying material.",
    path: "/services/graffiti-removal",
  },
  {
    id: 6,
    icon: (
      <Image src="/images/services/solarpanelcleaning.webp" alt="Solar Panel Cleaning" width={64} height={64} className="h-16 w-16 object-contain" />
    ),
    title: "Solar Panel Cleaning Service",
    paragraph:
      "Specialized cleaning to remove dust, pollen, and debris from solar panels, maximizing energy output and system efficiency.",
    path: "/services/solar-panel-cleaning",
  },
  {
    id: 7,
    icon: (
      <Image src="/images/services/screenreplacement.webp" alt="Screen Replacement" width={64} height={64} className="h-16 w-16 object-contain" />
    ),
    title: "Window & Door Screen Repair & Replacement",
    paragraph:
      "Window and door screen repair and full replacement to keep your home protected, ventilated, and looking its best.",
    path: "/services/screen-replacement",
  },
  {
    id: 8,
    icon: (
      <Image src="/images/services/holidaylighting.webp" alt="Holiday & Permanent Lighting" width={40} height={40} className="h-10 w-10" />
    ),
    title: "Holiday & Permanent Lighting Service",
    paragraph:
      "Professional Christmas and holiday light installation, safe removal, and storage — plus permanent outdoor lighting solutions.",
    path: "/services/holiday-lighting",
  },
];