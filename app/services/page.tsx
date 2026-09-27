import { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import servicesData from "./servicesData";

export const metadata: Metadata = {
  title: "Our Services | EcoTouch Service – Exterior Cleaning Chicago",
  description: "Explore all exterior cleaning services from EcoTouch Service: window cleaning, gutter services, pressure washing, deck restoration, and more. Serving Chicago & 30+ suburbs.",
  keywords: "exterior cleaning services Chicago, window cleaning, gutter cleaning, pressure washing, deck restoration, EcoTouch Service",
  alternates: { canonical: "https://ecotouchservice.com/services" },
  robots: { index: true, follow: true },
};

const serviceIcons: Record<string, string> = {
  "window-cleaning": "/images/services/windowcleaning.webp",
  "gutter-services": "/images/services/guttercleaning.webp",
  "pressure-soft-washing": "/images/services/pressurewashing.webp",
  "deck-fence-maintenance": "/images/services/deckstaining.webp",
  "graffiti-removal": "/images/services/graffitiremoval.webp",
  "solar-panel-cleaning": "/images/services/solarpanelcleaning.webp",
  "screen-replacement": "/images/services/screenreplacement.webp",
  "holiday-lighting": "/images/services/holidaylighting.webp",
  "gutter-guards-installation": "/images/services/guttercleaning.webp",
};

export default function ServicesPage() {
  return (
    <main className="pt-32">

      {/* HERO */}
      <section className="py-16 md:py-20 lg:py-28 bg-[#F9FAFB]">
        <div className="container">
          <div className="max-w-3xl mx-auto text-center">
            <span className="inline-block mb-3 text-sm font-bold uppercase tracking-widest text-primary">
              What We Offer
            </span>
            <h1 className="mb-6">Our Services</h1>
            <p className="text-lg font-medium leading-relaxed text-body-color md:text-xl">
              Professional, eco-friendly exterior cleaning for homes and businesses
              across Chicago and the surrounding suburbs.
            </p>
          </div>
        </div>
      </section>

      {/* SERVICES GRID */}
      <section className="py-16 md:py-20 lg:py-28 bg-white">
        <div className="container">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {servicesData.map((service) => (
              <Link
                key={service.id}
                href={`/services/${service.slug}`}
                className="group h-full rounded-xl bg-white p-8 shadow-one hover:shadow-two duration-300 text-center border border-stroke/50 flex flex-col hover:bg-primary transition-colors cursor-pointer"
              >
                <div className="mx-auto mb-8 flex h-[70px] w-[70px] items-center justify-center rounded-2xl bg-primary/10 transition-all duration-300 group-hover:bg-white/20">
                  <Image
                    src={serviceIcons[service.slug] ?? "/images/services/windowcleaning.webp"}
                    alt={service.title}
                    width={64}
                    height={64}
                    className="h-16 w-16 object-contain"
                  />
                </div>
                <h3 className="mb-4 text-xl font-bold text-black transition-colors duration-300 group-hover:text-white">
                  {service.title}
                </h3>
                <p className="text-base font-medium leading-relaxed text-body-color mb-6 flex-grow transition-colors duration-300 group-hover:text-white/80">
                  {service.shortDescription}
                </p>
                <div className="mt-auto">
                  <span className="text-sm font-bold uppercase tracking-wider text-primary transition-colors duration-300 group-hover:text-white">
                    Learn More →
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

    </main>
  );
}
