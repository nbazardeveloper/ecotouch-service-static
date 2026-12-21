import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { Metadata } from "next";
import fs from "fs";
import path from "path";
import servicesData from "../servicesData";
import blogData from "@/app/blog/blogData";
import { getFaqSectionForService } from "@/app/faq/faqData";
import ServicesCTA from "@/components/Services/ServicesCTA";
import ServiceArea from "@/components/Services/ServiceArea";
import { locations } from "@/lib/locations";

// Some services in servicesData.ts reference images (heroImage, before/after)
// that don't exist yet in /public. Checking existence server-side avoids
// shipping broken <img> requests to every visitor.
function imageExists(publicPath: string): boolean {
  try {
    return fs.existsSync(path.join(process.cwd(), "public", publicPath));
  } catch {
    return false;
  }
}

export async function generateStaticParams() {
  return servicesData.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const service = servicesData.find((s) => s.slug === slug);
  if (!service) return { title: "Service Not Found" };
  return {
    title: service.metaTitle,
    description: service.metaDescription,
    alternates: { canonical: `https://ecotouchservice.com/services/${service.slug}/` },
  };
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const service = servicesData.find((s) => s.slug === slug);
  if (!service) notFound();
  if (!service) return null;

  const heroImageOk = !!service.heroImage && imageExists(service.heroImage);
  const relatedPost = blogData.find((p) => p.relatedServiceSlug === service.slug);
  const faqSection = getFaqSectionForService(service.slug);
  const faqSchema = faqSection
    ? {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: faqSection.items.map((item) => ({
          "@type": "Question",
          name: item.q,
          acceptedAnswer: { "@type": "Answer", text: item.a },
        })),
      }
    : null;

  return (
    <>
      {faqSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
      )}

      {/* ── HERO ── */}
      <section className="relative bg-[#1E232E] pt-44 pb-24 overflow-hidden">
        <div className="absolute inset-0 opacity-10 pointer-events-none">
          <div className="absolute -top-10 -left-10 h-80 w-80 rounded-full bg-primary blur-3xl" />
          <div className="absolute bottom-0 right-10 h-60 w-60 rounded-full bg-primary blur-3xl" />
        </div>

        {heroImageOk && (
          <div className="absolute inset-0">
            <Image src={service.heroImage} alt={service.title} fill className="object-cover" style={{ objectPosition: service.heroImagePosition }} priority />
            <div className="absolute inset-0 bg-gradient-to-r from-[#1E232E] from-10% via-[#1E232E]/70 via-45% to-transparent" />
          </div>
        )}

        <div className="container relative z-10">
          <nav className="mb-8 flex items-center gap-2 text-[13px] text-white/40">
            <Link href="/" className="hover:text-white transition-colors">Home</Link>
            <span>/</span>
            <Link href="/services" className="hover:text-white transition-colors">Services</Link>
            <span>/</span>
            <span className="text-white/80">{service.title}</span>
          </nav>

          <div className="max-w-[680px]">
            <span className="inline-block mb-4 text-sm font-bold uppercase tracking-widest text-primary">
              Professional Service
            </span>
            <h1 className="mb-5 text-4xl font-bold text-white sm:text-5xl md:text-[52px] leading-tight">
              {service.title}
            </h1>
            <p className="mb-4 text-lg text-white/65 leading-relaxed max-w-[540px]">
              {service.shortDescription}
            </p>
            <div className="mb-8 flex flex-wrap items-center gap-2">
              <div className="inline-flex items-center gap-2 rounded-full bg-white/10 border border-white/20 px-4 py-2">
                <span className="text-base">📍</span>
                <span className="text-sm font-bold text-white">
                  Serving Chicago & {locations.length}+ Suburbs
                </span>
              </div>
              <div className="inline-flex items-center gap-2 rounded-full bg-white/10 border border-white/20 px-4 py-2">
                <span className="text-base">🏆</span>
                <span className="text-sm font-bold text-white">
                  8+ Years, 5,000+ Jobs Done
                </span>
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-4">
              {service.startingPrice && (
                <div className="rounded-full bg-white/10 border border-white/20 px-5 py-2.5">
                  <span className="text-white/60 text-sm">Starting </span>
                  <span className="text-white font-bold text-base">{service.startingPrice}</span>
                </div>
              )}
              <ServicesCTA />
            </div>
          </div>
        </div>
      </section>

      {/* ── SERVICE AREA (immediately confirms local coverage for search/PPC visitors) ── */}
      <ServiceArea />

      {/* ── ABOUT + FEATURES ── */}
      <section className="py-16 bg-gray-light/40">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">

            {/* LEFT */}
            <div>
              <span className="inline-block mb-3 text-sm font-bold uppercase tracking-widest text-primary">
                What's Included
              </span>
              <h2 className="mb-6 text-3xl font-bold text-black sm:text-4xl leading-tight">
                {service.title} — Everything You Need, Done Right
              </h2>
              <div className="space-y-4 mb-8">
                {service.fullDescription.split("\n").filter(Boolean).map((paragraph, i) => (
                  <p key={i} className="text-base leading-relaxed text-body-color">{paragraph}</p>
                ))}
              </div>
              <ul className="space-y-3">
                {service.features.map((feature, i) => (
                  <li key={i} className="flex items-start gap-3 text-base text-body-color">
                    <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary text-white text-[10px] font-bold">✓</span>
                    {feature}
                  </li>
                ))}
              </ul>
            </div>

            {/* RIGHT — всё в одном flex-col контейнере */}
            <div className="flex flex-col gap-6">

              {/* Our Work — before/after comparison, or a plain photo showcase
                  for services (like Holiday Lighting) where there's no real
                  "before" state to compare against. */}
              {service.beforeAfterImages && service.beforeAfterImages.length > 0 && (
                <div>
                  <span className="inline-block mb-1 text-sm font-bold uppercase tracking-widest text-primary">
                    Our Work
                  </span>
                  <h3 className="mb-4 text-xl font-bold text-black">
                    {service.photoGalleryOnly ? "See Our Work" : "Before & After"}
                  </h3>
                  <div className="flex flex-col gap-4">
                    {service.beforeAfterImages.map((pair, i) => (
                      <div key={i} className="overflow-hidden rounded-2xl border border-stroke shadow-one">
                        {pair.label && (
                          <div className="bg-[#1E232E] px-4 py-2">
                            <p className="text-sm font-bold text-white">{pair.label}</p>
                          </div>
                        )}
                        {pair.before === pair.after ? (
                          <div className="relative h-[360px]">
                            <Image src={pair.after} alt={pair.label ?? service.title} fill className="object-cover" />
                          </div>
                        ) : (
                        <div className="grid grid-cols-2">
                          <div className="relative h-[180px]">
                            <Image
                              src={pair.before}
                              alt={service.photoGalleryOnly ? service.title : "Before"}
                              fill
                              className="object-cover"
                            />
                            {!service.photoGalleryOnly && (
                              <span className="absolute top-2 left-2 rounded-full bg-black/60 px-2 py-0.5 text-[11px] font-bold text-white">Before</span>
                            )}
                          </div>
                          <div className="relative h-[180px]">
                            <Image
                              src={pair.after}
                              alt={service.photoGalleryOnly ? service.title : "After"}
                              fill
                              className="object-cover"
                            />
                            {!service.photoGalleryOnly && (
                              <span className="absolute top-2 right-2 rounded-full bg-primary px-2 py-0.5 text-[11px] font-bold text-white">After</span>
                            )}
                          </div>
                        </div>
                        )}
                      </div>
                    ))}
                  </div>
                  {!service.photoGalleryOnly && (
                    <Link
                      href="/gallery"
                      className="mt-3 inline-block text-sm font-bold text-primary hover:underline"
                    >
                      See the full before &amp; after gallery →
                    </Link>
                  )}
                </div>
              )}

              {/* Related blog guide, if we've written one for this service */}
              {relatedPost && (
                <Link
                  href={`/blog/${relatedPost.slug}`}
                  className="group flex items-start gap-4 rounded-2xl border-2 border-stroke bg-white p-6 hover:border-primary transition-all duration-300"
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
              )}

              {/* Why Choose EcoTouch */}
              <div className="rounded-3xl bg-[#1E232E] p-10 text-white">
                <h3 className="mb-6 text-xl font-bold">Why Choose EcoTouch?</h3>
                <div className="space-y-5">
                  {[
                    { icon: "🏆", title: "8+ Years, 5,000+ Jobs Done", text: "A track record you can verify, across Chicago and the surrounding suburbs." },
                    { icon: "🛡️", title: "2-Week Guarantee", text: "Not satisfied? We come back and fix it free." },
                    { icon: "🌿", title: "Eco-Friendly", text: "Biodegradable solutions safe for your family and pets." },
                    { icon: "⭐", title: "5-Star Rated", text: "five-star reviews from homeowners." },
                    { icon: "📋", title: "Licensed & Insured", text: "Fully licensed, bonded, and insured for your peace of mind." },
                  ].map((item, i) => (
                    <div key={i} className="flex items-start gap-4">
                      <span className="text-2xl">{item.icon}</span>
                      <div>
                        <p className="font-bold text-white text-sm">{item.title}</p>
                        <p className="text-white/55 text-sm mt-0.5">{item.text}</p>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="mt-8">
                  <ServicesCTA />
                </div>
              </div>

            </div>
          </div>
        </div>
      </section>

      {/* ── SUB-SERVICES ── */}
      {service.subServices && service.subServices.length > 0 && (
        <section className="py-16 bg-white">
          <div className="container">
            <div className="text-center mb-12">
              <span className="inline-block mb-3 text-sm font-bold uppercase tracking-widest text-primary">
                Our Services
              </span>
              <h2 className="text-3xl font-bold text-black sm:text-4xl">
                {service.title} — What We Offer
              </h2>
            </div>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {service.subServices.map((sub, i) => (
                <div key={i} className="group flex items-start gap-4 rounded-2xl border-2 border-stroke bg-white p-6 hover:border-primary transition-all duration-300">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary font-bold text-sm">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h3 className="mb-1 text-base font-bold text-black group-hover:text-primary transition-colors">
                      {sub.title}
                    </h3>
                    <p className="text-sm text-body-color leading-relaxed">{sub.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── FAQ (only rendered where we have real, non-duplicated Q&A for this service) ── */}
      {faqSection && (
        <section className="py-16 bg-gray-light/40">
          <div className="container">
            <div className="max-w-3xl mx-auto">
              <div className="text-center mb-12">
                <span className="inline-block mb-3 text-sm font-bold uppercase tracking-widest text-primary">
                  Questions
                </span>
                <h2 className="text-3xl font-bold text-black sm:text-4xl">
                  {service.title} — Frequently Asked Questions
                </h2>
              </div>
              <div className="space-y-6">
                {faqSection.items.map((item) => (
                  <div
                    key={item.q}
                    className="rounded-xl bg-white border border-stroke/50 p-8 hover:border-primary hover:shadow-one transition-all duration-300"
                  >
                    <h3 className="mb-3 text-lg font-bold text-black">{item.q}</h3>
                    <p className="text-base font-medium leading-relaxed text-body-color">{item.a}</p>
                  </div>
                ))}
              </div>
              <p className="mt-8 text-center text-sm text-body-color">
                More questions?{" "}
                <Link href="/faq" className="font-bold text-primary hover:underline">
                  See our full FAQ →
                </Link>
              </p>
            </div>
          </div>
        </section>
      )}

      {/* ── CTA ── */}
      <section className="py-20 bg-primary">
        <div className="container text-center">
          <h2 className="mb-4 text-3xl font-bold text-white sm:text-4xl">
            Ready to Book {service.title}?
          </h2>
          <p className="mb-8 text-white/80 text-base max-w-[480px] mx-auto leading-relaxed">
            Get a free no-obligation estimate for {service.title.toLowerCase()} at your property.
          </p>
          <ServicesCTA inverted />
        </div>
      </section>

      {/* ── OTHER SERVICES ── */}
      <section className="py-16 bg-white">
        <div className="container">
          <h2 className="mb-10 text-2xl font-bold text-black text-center">Other Services</h2>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
            {servicesData.filter((s) => s.slug !== service.slug).map((s) => (
              <Link
                key={s.slug}
                href={`/services/${s.slug}`}
                className="group rounded-2xl border-2 border-stroke bg-white p-5 text-center hover:border-primary transition-all duration-300"
              >
                <p className="text-sm font-bold text-black group-hover:text-primary transition-colors leading-tight">
                  {s.title}
                </p>
                {s.startingPrice && (
                  <p className="mt-1 text-xs text-body-color">{s.startingPrice}</p>
                )}
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}