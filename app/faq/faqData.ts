export type FaqItem = { q: string; a: string };
export type FaqSection = { category: string; items: FaqItem[] };

const faqs: FaqSection[] = [
  {
    category: "General",
    items: [
      { q: "What areas do you serve?", a: "We serve Chicago and 30+ suburbs including Northbrook, Evanston, Highland Park, Winnetka, Wilmette, Glenview, Lake Forest, Deerfield, Glencoe, Kenilworth, Lincolnshire, and Buffalo Grove. Call us at (224) 446-4506 to confirm your area." },
      { q: "Are you licensed and insured?", a: "Yes. EcoTouch Service is fully licensed and insured in the state of Illinois. We carry general liability insurance and workers' compensation coverage on every job." },
      { q: "Do you offer a satisfaction guarantee?", a: "Every job comes with a 2-week satisfaction guarantee. If anything does not meet your expectations, we will return and fix it at no additional charge — no questions asked." },
      { q: "How do I get a quote?", a: "Fill out the free quote form on our website or call us at (224) 446-4506. We respond within 2 hours and can usually schedule a visit within the same week." },
      { q: "What are your working hours?", a: "We operate Monday through Saturday, 8:00 AM to 7:00 PM." },
    ],
  },
  {
    category: "Eco-Friendly Cleaning",
    items: [
      { q: "Are your cleaning products safe for kids and pets?", a: "Yes. We use only biodegradable, plant-based cleaning solutions that are non-toxic and safe for children, pets, and your landscaping." },
      { q: "What is soft washing and how is it different from pressure washing?", a: "Soft washing uses low-pressure water with eco-safe solutions to safely remove mold, algae, and dirt from delicate surfaces like siding and roofs. Pressure washing uses high-pressure water for harder surfaces like driveways and concrete. We recommend the right method based on your surface type." },
      { q: "Will your chemicals damage my garden or lawn?", a: "No. Our biodegradable solutions are safe for surrounding vegetation. We also rinse and protect your plants before and after any chemical application." },
    ],
  },
  {
    category: "Window Cleaning",
    items: [
      { q: "Do you clean both interior and exterior windows?", a: "Yes, we offer both interior and exterior window cleaning. You can book just exterior, just interior, or both." },
      { q: "Can you remove hard water stains from windows?", a: "Yes. Hard water stain removal is one of our specialties. We use professional-grade mineral deposit removers that safely dissolve calcium and lime buildup without scratching the glass." },
      { q: "Do you clean skylights and storm windows?", a: "Yes. We offer skylight cleaning, full storm window disassembly and cleaning, as well as screen removal, cleaning, and reinstallation." },
      { q: "How often should I have my windows professionally cleaned?", a: "For most homes in Chicago, we recommend 2–4 times per year. Homes near construction, busy roads, or with lots of trees may benefit from more frequent cleaning." },
    ],
  },
  {
    category: "Gutter Services",
    items: [
      { q: "What does gutter cleaning include?", a: "Full debris removal from gutters and downspouts, downspout flushing to check for blockages, and a visual inspection for damage, sagging, or leaks. We also clean up any debris that falls to the ground." },
      { q: "How often should gutters be cleaned in Chicago?", a: "At least twice a year — once in late spring after tree seeds fall, and once in late autumn after leaves drop. Homes with many trees may need 3–4 times per year." },
      { q: "Do you install gutter guards?", a: "Yes. We offer gutter guard installation to reduce debris buildup and minimize future cleaning needs." },
    ],
  },
  {
    category: "Pricing & Discounts",
    items: [
      { q: "How much does window cleaning cost in Chicago?", a: "Pricing depends on the number of windows, their size, and whether you need interior cleaning. We offer free, no-obligation quotes. Call (224) 446-4506 or fill out our online form." },
      { q: "What discounts do you offer?", a: "15% off for first-time customers, neighbor group discount (up to 25% off), Home Care Club discount (15–20% off for annual commitments), and 50% off window cleaning when booked with a house washing service." },
      { q: "Is there a minimum job size?", a: "We do not have a strict minimum, but some services may have a minimum charge. We are always upfront about pricing before any work begins." },
    ],
  },
];

/**
 * Maps a service slug (servicesData.ts) to the FAQ category that genuinely
 * covers it, so service pages can surface real, non-duplicated Q&A instead
 * of generic filler. Services without a dedicated category simply don't
 * render an FAQ block — better than diluting every page with the same
 * boilerplate questions.
 */
export const serviceSlugToFaqCategory: Record<string, string> = {
  "window-cleaning": "Window Cleaning",
  "gutter-services": "Gutter Services",
  "gutter-guards-installation": "Gutter Services",
};

export function getFaqSectionForService(serviceSlug: string): FaqSection | undefined {
  const category = serviceSlugToFaqCategory[serviceSlug];
  if (!category) return undefined;
  return faqs.find((s) => s.category === category);
}

export default faqs;
