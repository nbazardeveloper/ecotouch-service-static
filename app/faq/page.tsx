import { Metadata } from "next";
import Link from "next/link";
import faqs from "./faqData";

export const metadata: Metadata = {
  title: "FAQ | EcoTouch Service – Exterior Cleaning Chicago",
  description: "Frequently asked questions about EcoTouch Service. Window cleaning, gutter services, pressure washing, pricing, service area and satisfaction guarantee in Chicago.",
  keywords: "exterior cleaning FAQ Chicago, window cleaning questions, gutter cleaning Chicago FAQ, how much does pressure washing cost Chicago, eco-friendly cleaning questions",
  alternates: { canonical: "https://ecotouchservice.com/faq" },
  robots: { index: true, follow: true },
};

export default function FAQPage() {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.flatMap((section) =>
      section.items.map((item) => ({
        "@type": "Question",
        name: item.q,
        acceptedAnswer: { "@type": "Answer", text: item.a },
      }))
    ),
  };

  return (
    <main className="pt-32">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      {/* HERO */}
      <section className="py-16 md:py-20 lg:py-28 bg-[#F9FAFB]">
        <div className="container">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="mb-6">Frequently Asked Questions</h1>
            <p className="text-lg font-medium leading-relaxed text-body-color md:text-xl">
              Everything you need to know about our exterior cleaning services in Chicago and suburbs.
              Can't find your answer?{" "}
              <a href="tel:+12244464506" className="text-primary font-bold hover:underline">
                Call (224) 446-4506
              </a>
            </p>
          </div>
        </div>
      </section>

      {/* FAQ SECTIONS */}
      <section className="py-16 md:py-20 lg:py-28 bg-white">
        <div className="container">
          <div className="max-w-3xl mx-auto space-y-16">
            {faqs.map((section) => (
              <div key={section.category}>
                {/* Category heading */}
                <h2 className="mb-8 pb-4 border-b border-stroke">
                  {section.category}
                </h2>
                <div className="space-y-8">
                  {section.items.map((item) => (
                    <div
                      key={item.q}
                      className="rounded-xl bg-[#F9FAFB] border border-stroke/50 p-8 hover:border-primary hover:shadow-one transition-all duration-300"
                    >
                      <h3 className="mb-3 text-lg font-bold text-black">{item.q}</h3>
                      <p className="text-base font-medium leading-relaxed text-body-color">{item.a}</p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 md:py-20 lg:py-28 bg-primary">
        <div className="container text-center">
          <h2 className="mb-6 text-white">Still Have Questions?</h2>
          <p className="text-white/80 text-lg font-medium mb-10 max-w-xl mx-auto">
            Our team is available Monday–Saturday, 8AM–7PM. We respond within 2 hours.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="tel:+12244464506"
              className="rounded-full bg-white px-10 py-4 text-base font-bold text-primary hover:bg-white/90 transition-all duration-300 btn-animate"
            >
              Call (224) 446-4506
            </a>
            <Link
              href="/contact"
              className="rounded-full border-2 border-white px-10 py-4 text-base font-bold text-white hover:bg-white hover:text-primary transition-all duration-300 btn-animate"
            >
              Get a Free Quote
            </Link>
          </div>
        </div>
      </section>

    </main>
  );
}