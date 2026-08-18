import Link from "next/link";
import faqs from "@/app/faq/faqData";

// Homepage gets a focused subset — the questions any first-time visitor
// has regardless of which service they need — instead of the full,
// service-specific FAQ list that lives on /faq. Anyone with a
// service-specific question gets pointed there instead of being served a
// wall of unrelated Q&A here.
const HOME_FAQ_CATEGORIES = ["General", "Pricing & Discounts"];

export default function HomeFaq() {
  const items = faqs
    .filter((section) => HOME_FAQ_CATEGORIES.includes(section.category))
    .flatMap((section) => section.items);

  if (items.length === 0) return null;

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };

  return (
    <section id="faq" className="py-16 md:py-20 lg:py-28 bg-gray-light/40">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <div className="container">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <span className="inline-block mb-3 text-sm font-bold uppercase tracking-widest text-primary">
              Questions
            </span>
            <h2 className="text-3xl font-bold text-black sm:text-4xl">
              Common Questions, Answered
            </h2>
          </div>

          <div className="space-y-6">
            {items.map((item) => (
              <div key={item.q} className="rounded-xl bg-white border border-stroke/50 p-8">
                <h3 className="mb-3 text-lg font-bold text-black">{item.q}</h3>
                <p className="text-base font-medium leading-relaxed text-body-color">{item.a}</p>
              </div>
            ))}
          </div>

          <p className="mt-8 text-center text-sm text-body-color">
            Have a question about a specific service?{" "}
            <Link href="/faq" className="font-bold text-primary hover:underline">
              See the full FAQ →
            </Link>
          </p>
        </div>
      </div>
    </section>
  );
}
