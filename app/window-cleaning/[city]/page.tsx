import fs from "fs";
import path from "path";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Metadata } from "next";
import servicesData from "@/app/services/servicesData";
import testimonialsData from "@/components/Testimonials/testimonialsData";
import GoogleReviewsBadge from "@/components/Common/GoogleReviewsBadge";
import faqData from "@/app/faq/faqData";
import blogData from "@/app/blog/blogData";
import citiesData from "../citiesData";
import StickyQuoteCTA from "@/components/LeadForm/StickyQuoteCTA";
import QuoteLeadForm from "@/components/LeadForm/QuoteLeadForm";
import ProjectsMap from "@/components/ProjectsMap";

const service = servicesData.find((s) => s.slug === "window-cleaning")!;
const windowFaq = faqData.find((f) => f.category === "Window Cleaning");
const relatedPost = blogData.find((p) => p.relatedServiceSlug === "window-cleaning");

// Same dedicated hero background as /window-cleaning-chicago — kept
// separate from servicesData.heroImage so it doesn't affect /services/window-cleaning.
const HERO_IMAGE = "/images/hero/landing-windows.webp";
const pricingFaq = faqData.find((f) => f.category === "Pricing & Discounts");

function imageExists(publicPath: string): boolean {
  try {
    return fs.existsSync(path.join(process.cwd(), "public", publicPath));
  } catch {
    return false;
  }
}

export async function generateStaticParams() {
  return citiesData.map((c) => ({ city: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ city: string }>;
}): Promise<Metadata> {
  const { city } = await params;
  const cityData = citiesData.find((c) => c.slug === city);
  if (!cityData) return { title: "Page Not Found" };

  const title = `${cityData.name} Window Cleaning | EcoTouch Service`;
  const description = `Professional window cleaning in ${cityData.name}, IL. Streak-free results, eco-friendly products, licensed & insured. 25% off your first service — free quote in 2 hours.`;

  return {
    title,
    description,
    alternates: { canonical: `https://ecotouchservice.com/window-cleaning/${cityData.slug}` },
    openGraph: { title, description, url: `https://ecotouchservice.com/window-cleaning/${cityData.slug}`, type: "website" },
  };
}

export default async function CityWindowCleaningPage({
  params,
}: {
  params: Promise<{ city: string }>;
}) {
  const { city } = await params;
  const cityData = citiesData.find((c) => c.slug === city);
  if (!cityData) notFound();

  const heroImageOk = imageExists(HERO_IMAGE);

  const schema = {
    "@context": "https://schema.org",
    "@type": "Service",
    serviceType: "Window Cleaning",
    provider: {
      "@type": "LocalBusiness",
      name: "EcoTouch Service",
      telephone: "+12244464506",
      address: {
        "@type": "PostalAddress",
        streetAddress: "1202 Williamsbury Dr",
        addressLocality: "Crystal Lake",
        addressRegion: "IL",
        postalCode: "60012",
      },
    },
    areaServed: { "@type": "City", name: cityData.name },
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [...(windowFaq?.items ?? []), ...(pricingFaq?.items ?? [])].map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

      {/* ── HERO ── */}
      <section className="relative bg-[#1E232E] pt-52 md:pt-56 pb-20 overflow-hidden">
        <div className="absolute inset-0 opacity-10 pointer-events-none">
          <div className="absolute -top-10 -left-10 h-80 w-80 rounded-full bg-primary blur-3xl" />
          <div className="absolute bottom-0 right-10 h-60 w-60 rounded-full bg-primary blur-3xl" />
        </div>

        {heroImageOk && (
          <div className="absolute inset-0">
            <Image src={HERO_IMAGE} alt={`Window Cleaning ${cityData.name}`} fill className="object-cover" priority />
            {/* Solid on the left (backs the text block), fading fully
                transparent on the right so the photo shows clearly there. */}
            <div className="absolute inset-0 bg-gradient-to-r from-[#1E232E] from-10% via-[#1E232E]/70 via-45% to-transparent" />
          </div>
        )}

        <div className="container relative z-10">
          <nav className="mb-8 flex items-center gap-2 text-[13px] text-white/40">
            <Link href="/" className="hover:text-white transition-colors">Home</Link>
            <span>/</span>
            <Link href="/window-cleaning-chicago" className="hover:text-white transition-colors">Window Cleaning</Link>
            <span>/</span>
            <span className="text-white/80">{cityData.name}</span>
          </nav>

          <div className="max-w-[680px]">
            <span className="inline-block mb-4 text-sm font-bold uppercase tracking-widest text-primary">
              {cityData.county} — {cityData.driveTimeFromHQ}
            </span>
            <h1 className="mb-5 text-4xl font-bold text-white sm:text-5xl md:text-[52px] leading-tight">
              Window Cleaning services in {cityData.name}, IL
            </h1>
            <p className="mb-6 text-lg text-white/90 leading-relaxed max-w-[560px]">
              {cityData.blurb}
            </p>

            {/* Real, computed Google rating — up front as social proof. */}
            <div className="mb-6">
              <GoogleReviewsBadge />
            </div>

            <div className="flex flex-wrap items-center gap-4 mb-7">
              <a href="#quote-form" className="btn-animate rounded-full bg-primary px-9 py-3.5 text-[15px] font-bold text-white hover:bg-primary/90 transition-all shadow-xl shadow-primary/30">
                Get a Free Quote — 25% Off First Service →
              </a>
              <a href="tel:+12244464506" className="rounded-full border-2 border-white/25 px-9 py-3.5 text-[15px] font-bold text-white hover:border-primary hover:text-primary transition-colors">
                (224) 446-4506
              </a>
            </div>

            {/* Editorial trust line — plain facts, no boxes competing with
                the headline or the CTA. */}
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm font-semibold text-white/70">
              <span className="inline-flex items-center gap-1.5">🛡️ Licensed &amp; Insured</span>
              <span className="hidden sm:block h-4 w-px bg-white/20" />
              <span className="inline-flex items-center gap-1.5">✔ 2-Week Guarantee</span>
              <span className="hidden sm:block h-4 w-px bg-white/20" />
              <span className="inline-flex items-center gap-1.5">🏆 8+ Years, 5,000+ Jobs Done</span>
            </div>
          </div>
        </div>
      </section>

      {/* ── LOCAL NOTE ── */}
      <section className="bg-white border-b border-stroke py-5">
        <div className="container flex flex-wrap items-center gap-3">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-primary/10 px-3.5 py-1.5 text-sm font-bold text-primary">
            📍 {cityData.landmark}
          </span>
          <span className="text-sm text-body-color">
            Also serving nearby towns — see the{" "}
            <Link href="/window-cleaning-chicago" className="font-bold text-primary hover:underline">
              full Chicago-area service map
            </Link>.
          </span>
        </div>
      </section>

      {/* ── WHAT'S INCLUDED ── */}
      <section className="py-16 bg-gray-light/40">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            <div>
              <span className="inline-block mb-3 text-sm font-bold uppercase tracking-widest text-primary">What's Included</span>
              <h2 className="mb-6 text-3xl font-bold text-black sm:text-4xl leading-tight">
                Window Cleaning — Done Right in {cityData.name}
              </h2>
              <ul className="space-y-3">
                {service.features.map((f, i) => (
                  <li key={i} className="flex items-start gap-3 text-base text-body-color">
                    <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary text-white text-[10px] font-bold">✓</span>
                    {f}
                  </li>
                ))}
              </ul>
              {service.startingPrice && (
                <div className="mt-8 flex flex-wrap items-center gap-4 rounded-2xl border-2 border-primary/25 bg-primary/5 px-6 py-5">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-primary">Starting At</p>
                    <p className="text-3xl font-bold text-black leading-none mt-1">{service.startingPrice}</p>
                  </div>
                  <p className="flex-1 min-w-[220px] text-sm text-body-color leading-relaxed">
                    Final price depends on window count and size — confirmed for free before any work starts. No surprises.
                  </p>
                </div>
              )}
            </div>

            {service.subServices && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {service.subServices.slice(0, 6).map((sub, i) => (
                  <div key={i} className="rounded-2xl border-2 border-stroke bg-white p-6">
                    <p className="mb-1.5 text-base font-bold text-black">{sub.title}</p>
                    <p className="text-sm text-body-color leading-relaxed">{sub.description}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* ── RELATED GUIDE ── */}
      {relatedPost && (
        <section className="py-10 bg-white">
          <div className="container">
            <Link
              href={`/blog/${relatedPost.slug}`}
              className="group mx-auto flex max-w-[720px] items-start gap-4 rounded-2xl border-2 border-stroke bg-white p-6 hover:border-primary transition-all duration-300"
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary text-lg">
                📖
              </span>
              <div>
                <p className="mb-1 text-xs font-bold uppercase tracking-wider text-primary">
                  Free Guide
                </p>
                <p className="mb-1 text-base font-bold text-black group-hover:text-primary transition-colors leading-snug">
                  {relatedPost.title}
                </p>
                <p className="text-sm text-body-color leading-relaxed">{relatedPost.excerpt}</p>
              </div>
            </Link>
          </div>
        </section>
      )}

      {/* ── BEFORE / AFTER ── */}
      {service.beforeAfterImages && service.beforeAfterImages.length > 0 && (
        <section className="py-16 bg-white">
          <div className="container">
            <div className="text-center mb-12">
              <span className="inline-block mb-3 text-sm font-bold uppercase tracking-widest text-primary">Our Work</span>
              <h2 className="text-3xl font-bold text-black sm:text-4xl">Before &amp; After</h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {service.beforeAfterImages.map((pair, i) => (
                <div key={i} className="overflow-hidden rounded-2xl border border-stroke shadow-one">
                  {pair.label && (
                    <div className="bg-[#1E232E] px-4 py-2">
                      <p className="text-sm font-bold text-white">{pair.label}</p>
                    </div>
                  )}
                  <div className="grid grid-cols-2">
                    <div className="relative h-[220px]">
                      <Image src={pair.before} alt="Before" fill className="object-cover" />
                      <span className="absolute top-2 left-2 rounded-full bg-black/60 px-2 py-0.5 text-[11px] font-bold text-white">Before</span>
                    </div>
                    <div className="relative h-[220px]">
                      <Image src={pair.after} alt="After" fill className="object-cover" />
                      <span className="absolute top-2 right-2 rounded-full bg-primary px-2 py-0.5 text-[11px] font-bold text-white">After</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── TESTIMONIALS (honest framing — not claimed as city-specific) ── */}
      <section className="py-16 bg-gray-light/40">
        <div className="container">
          <div className="text-center mb-12">
            <span className="inline-block mb-3 text-sm font-bold uppercase tracking-widest text-primary">Reviews</span>
            <h2 className="text-3xl font-bold text-black sm:text-4xl">What Our Clients Say</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {testimonialsData.slice(0, 3).map((t) => (
              <div key={t.id} className="rounded-2xl border border-stroke bg-white p-6">
                <div className="mb-3 text-primary">{"★".repeat(t.star)}</div>
                <p className="mb-4 text-sm text-body-color leading-relaxed">&ldquo;{t.content}&rdquo;</p>
                <p className="text-sm font-bold text-black">{t.name}</p>
                <p className="text-xs text-body-color">{t.designation}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FAQ ── */}
      <section className="py-16 bg-white">
        <div className="container">
          <div className="max-w-3xl mx-auto">
            <div className="text-center mb-12">
              <span className="inline-block mb-3 text-sm font-bold uppercase tracking-widest text-primary">Questions</span>
              <h2 className="text-3xl font-bold text-black sm:text-4xl">{cityData.name} Window Cleaning — FAQ</h2>
            </div>
            <div className="space-y-6">
              {[...(windowFaq?.items ?? []), ...(pricingFaq?.items ?? [])].map((item) => (
                <div key={item.q} className="rounded-xl bg-gray-light/30 border border-stroke/50 p-8">
                  <h3 className="mb-3 text-lg font-bold text-black">{item.q}</h3>
                  <p className="text-base font-medium leading-relaxed text-body-color">{item.a}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── OTHER PILOT CITIES (internal linking) ── */}
      <section className="py-16 bg-gray-light/40">
        <div className="container">
          <h2 className="mb-8 text-2xl font-bold text-black text-center">Also Serving Nearby</h2>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
            {citiesData.filter((c) => c.slug !== cityData.slug).map((c) => (
              <Link
                key={c.slug}
                href={`/window-cleaning/${c.slug}`}
                className="group rounded-2xl border-2 border-stroke bg-white p-5 text-center hover:border-primary transition-all duration-300"
              >
                <p className="text-sm font-bold text-black group-hover:text-primary transition-colors leading-tight">
                  {c.name}
                </p>
                <p className="mt-1 text-xs text-body-color">{c.county}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── PROJECTS MAP ── */}
      <ProjectsMap />

      {/* ── FINAL CTA + FORM ── */}
      <section id="quote-form" className="py-20 bg-[#1E232E]">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center max-w-[1000px] mx-auto">
            <div>
              <span className="inline-block mb-3 text-sm font-bold uppercase tracking-widest text-primary">Get Started</span>
              <h2 className="mb-4 text-3xl font-bold text-white sm:text-4xl leading-tight">
                Get Your Free Quote — {cityData.name}
              </h2>
              <p className="mb-6 text-white/60 text-base leading-relaxed">
                Fill out the form and we&apos;ll respond within 2 hours. First-time customers save 25%.
              </p>
              <div className="space-y-3">
                {["Licensed & insured in Illinois", "2-week satisfaction guarantee", "Eco-friendly, pet-safe products"].map((point) => (
                  <div key={point} className="flex items-center gap-3 text-sm text-white/70">
                    <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary text-white text-[10px] font-bold">✓</span>
                    {point}
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-2xl bg-white/5 border border-white/10 p-6 md:p-8">
              <QuoteLeadForm
                service="Window Cleaning"
                source={`window-cleaning-${cityData.slug}-landing`}
                thankYouPath="/window-cleaning-chicago/thank-you"
              />
            </div>
          </div>
        </div>
      </section>

      <StickyQuoteCTA headline="25% OFF your first window cleaning" />
    </>
  );
}
