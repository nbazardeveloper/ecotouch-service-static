import { Metadata } from "next";
import Gallery from "@/components/Gallery";
import ServicesCTA from "@/components/Services/ServicesCTA";

export const metadata: Metadata = {
  title: "Before & After Gallery | EcoTouch Service — Chicago Exterior Cleaning",
  description:
    "See real before-and-after results from window cleaning, gutter cleaning, pressure washing, deck staining, and more across Chicago and the North Shore suburbs.",
  keywords:
    "before and after pressure washing, window cleaning results, gutter cleaning before after, deck staining before after Chicago",
  alternates: { canonical: "https://ecotouchservice.com/gallery" },
  robots: { index: true, follow: true },
};

export default function GalleryPage() {
  return (
    <main className="pt-32">
      {/* HERO */}
      <section className="py-16 md:py-20 lg:py-24 bg-white">
        <div className="container">
          <div className="max-w-2xl mx-auto text-center">
            <span className="inline-block mb-4 text-sm font-bold uppercase tracking-widest text-primary">
              Our Work
            </span>
            <h1 className="mb-4">Before &amp; After Gallery</h1>
            <p className="text-lg text-body-color leading-relaxed">
              Every photo below is from an actual EcoTouch job — window cleaning, gutter cleaning, pressure
              &amp; soft washing, deck &amp; fence maintenance, and more, across Chicago and the surrounding suburbs.
            </p>
          </div>
        </div>
      </section>

      {/* Full gallery, no limit — title suppressed, the hero above already covers it */}
      <Gallery showTitle={false} />

      {/* CTA */}
      <section className="py-16 md:py-20 lg:py-28 bg-primary">
        <div className="container text-center">
          <h2 className="mb-6 text-white">Want Results Like These?</h2>
          <p className="text-white/80 text-lg font-medium mb-10 max-w-xl mx-auto">
            Get a free, no-obligation quote for your property.
          </p>
          <ServicesCTA inverted />
        </div>
      </section>
    </main>
  );
}
