import fs from "fs";
import path from "path";
import Image from "next/image";
import Link from "next/link";
import servicesData from "@/app/services/servicesData";
import testimonialsData from "@/components/Testimonials/testimonialsData";
import GoogleReviewsBadge from "@/components/Common/GoogleReviewsBadge";
import whyChooseUsData from "@/components/WhyChooseUs/whyChooseUsData";
import { FaqItem } from "@/app/faq/faqData";
import {
  primaryCounties,
  secondaryCounties,
  totalCityCount,
} from "@/app/window-cleaning-chicago/countiesData";
import QuoteLeadForm from "@/components/LeadForm/QuoteLeadForm";
import StickyQuoteCTA from "@/components/LeadForm/StickyQuoteCTA";

function imageExists(publicPath: string): boolean {
  try {
    return fs.existsSync(path.join(process.cwd(), "public", publicPath));
  } catch {
    return false;
  }
}

export type ServiceLandingPageProps = {
  /** Slug into servicesData.ts, e.g. "gutter-services". */
  serviceSlug: string;
  /** H1 headline, e.g. "Professional Gutter Cleaning in Chicago". */
  pageTitle: string;
  /** One or two sentences under the H1. */
  heroSubtitle: string;
  /** Small uppercase label above the H1. Defaults to the 2-hour response promise. */
  badgeText?: string;
  /** Orange discount badge text next to the trust badges. */
  discountBadgeText?: string;
  /** Overrides service.heroImage if a dedicated landing hero exists. */
  heroImage?: string;
  /** H2 above the description/features block. */
  includedHeading?: string;
  /** H2 above the county/city service-area grid. */
  areaHeading?: string;
  /** Intro line under the service-area H2. */
  areaSubheading?: string;
  /** H2 above the FAQ block. */
  faqHeading?: string;
  /** Resolved FAQ items to show (caller merges whichever categories apply). */
  faqItems: FaqItem[];
  /** Lead payload service name + GA4 event label. */
  leadServiceName: string;
  /** Short tag identifying the landing page, e.g. "gutter-cleaning-chicago-landing". */
  source: string;
  /** Redirect target after a successful submit. */
  thankYouPath: string;
  /** Headline in the floating sticky CTA bar. */
  stickyHeadline?: string;
  /** Optional: map a service-area city name to its own dedicated page, if one exists. */
  resolveCityHref?: (city: string) => string | undefined;
};

export default function ServiceLandingPage({
  serviceSlug,
  pageTitle,
  heroSubtitle,
  badgeText = "Free Quote in 2 Hours",
  discountBadgeText = "25% Off First Service",
  heroImage,
  includedHeading,
  areaHeading,
  areaSubheading = "Primary coverage: Cook, Will & McHenry counties. We also take jobs in DuPage and Lake counties on request.",
  faqHeading,
  faqItems,
  leadServiceName,
  source,
  thankYouPath,
  stickyHeadline,
  resolveCityHref,
}: ServiceLandingPageProps) {
  const service = servicesData.find((s) => s.slug === serviceSlug);
  if (!service) return null;

  const HERO_IMAGE = heroImage ?? service.heroImage;
  const heroImageOk = imageExists(HERO_IMAGE);

  const resolvedIncludedHeading = includedHeading ?? `${service.title} — Done Right, Every Time`;
  const resolvedAreaHeading = areaHeading ?? `${service.title} Across ${totalCityCount}+ Communities`;
  const resolvedFaqHeading = faqHeading ?? `${service.title} — FAQ`;
  const resolvedStickyHeadline = stickyHeadline ?? `25% OFF your first ${service.title.toLowerCase()}`;

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqItems.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };

  return (
    <>
      {faqItems.length > 0 && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
      )}

      {/* ── HERO ── */}
      <section className="relative bg-[#1E232E] pt-52 md:pt-56 pb-20 overflow-hidden">
        <div className="absolute inset-0 opacity-10 pointer-events-none">
          <div className="absolute -top-10 -left-10 h-80 w-80 rounded-full bg-primary blur-3xl" />
          <div className="absolute bottom-0 right-10 h-60 w-60 rounded-full bg-primary blur-3xl" />
        </div>

        {heroImageOk && (
          <div className="absolute inset-0">
            <Image src={HERO_IMAGE} alt={pageTitle} fill className="object-cover" priority />
            <div className="absolute inset-0 bg-gradient-to-r from-[#1E232E] from-10% via-[#1E232E]/70 via-45% to-transparent" />
          </div>
        )}

        <div className="container relative z-10">
          <div className="max-w-[680px]">
            <span className="inline-block mb-4 text-sm font-bold uppercase tracking-widest text-primary">
              {badgeText}
            </span>
            <h1 className="mb-5 text-4xl font-bold text-white sm:text-5xl md:text-[52px] leading-tight">
              {pageTitle}
            </h1>
            <p className="mb-6 text-lg text-white/90 leading-relaxed max-w-[560px]">
              {heroSubtitle}
            </p>

            <div className="mb-7 flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded bg-orange-500/20 border border-orange-500/50 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-orange-300">
                {discountBadgeText}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded bg-white/10 border border-white/25 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-white/80">
                🛡️ Licensed &amp; Insured
              </span>
              <span className="inline-flex items-center gap-1.5 rounded bg-white/10 border border-white/25 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-white/80">
                ✔ 2-Week Guarantee
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <a
                href="#quote-form"
                className="btn-animate rounded-full bg-primary px-9 py-3.5 text-[15px] font-bold text-white hover:bg-primary/90 transition-all shadow-xl shadow-primary/30"
              >
                Get a Free Quote →
              </a>
              <a
                href="tel:+12244464506"
                className="rounded-full border-2 border-white/25 px-9 py-3.5 text-[15px] font-bold text-white hover:border-primary hover:text-primary transition-colors"
              >
                (224) 446-4506
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ── SERVICE AREA STRIP ── */}
      <section className="bg-white border-b border-stroke py-5">
        <div className="container">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
            <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-primary/10 px-3.5 py-1.5 text-sm font-bold text-primary">
              📍 Primary service area:
            </span>
            {primaryCounties.map((c) => (
              <span
                key={c.county}
                className="rounded-full border border-stroke bg-gray-light/50 px-3 py-1 text-sm font-medium text-black"
              >
                {c.county}
              </span>
            ))}
            <span className="text-sm text-body-color">
              — also serving DuPage &amp; Lake counties, see full list below
            </span>
          </div>
        </div>
      </section>

      {/* ── WHAT'S INCLUDED ── */}
      <section className="py-16 bg-gray-light/40">
        <div className="container">
          <div className={`grid grid-cols-1 gap-12 items-start ${service.subServices ? "lg:grid-cols-2" : ""}`}>
            <div>
              <span className="inline-block mb-3 text-sm font-bold uppercase tracking-widest text-primary">
                What&apos;s Included
              </span>
              <h2 className="mb-6 text-3xl font-bold text-black sm:text-4xl leading-tight">
                {resolvedIncludedHeading}
              </h2>
              <div className="space-y-4 mb-8">
                {service.fullDescription.split("\n").filter(Boolean).map((p, i) => (
                  <p key={i} className="text-base leading-relaxed text-body-color">{p}</p>
                ))}
              </div>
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
                    Final price depends on the scope of the job — confirmed for free before any work starts. No surprises.
                  </p>
                </div>
              )}
            </div>

            {service.subServices && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {service.subServices.slice(0, 8).map((sub, i) => (
                  <div key={i} className="rounded-2xl border-2 border-stroke bg-white p-5">
                    <p className="mb-1 text-sm font-bold text-black">{sub.title}</p>
                    <p className="text-xs text-body-color leading-relaxed">{sub.description}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* ── BEFORE / AFTER ── */}
      {service.beforeAfterImages && service.beforeAfterImages.length > 0 && (
        <section className="py-16 bg-white">
          <div className="container">
            <div className="text-center mb-12">
              <span className="inline-block mb-3 text-sm font-bold uppercase tracking-widest text-primary">Our Work</span>
              <h2 className="text-3xl font-bold text-black sm:text-4xl">
                {service.photoGalleryOnly ? "Our Recent Work" : "Before & After"}
              </h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {service.beforeAfterImages.map((pair, i) => {
                const galleryOnly = service.photoGalleryOnly || pair.before === pair.after;
                return (
                  <div key={i} className="overflow-hidden rounded-2xl border border-stroke shadow-one">
                    {pair.label && (
                      <div className="bg-[#1E232E] px-4 py-2">
                        <p className="text-sm font-bold text-white">{pair.label}</p>
                      </div>
                    )}
                    {galleryOnly ? (
                      <div className="relative h-[260px]">
                        <Image src={pair.after} alt={pair.label ?? service.title} fill className="object-cover" />
                      </div>
                    ) : (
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
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* ── WHY CHOOSE US ── */}
      <section className="py-16 bg-gray-light/40">
        <div className="container">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
            {whyChooseUsData.map((item) => (
              <div key={item.id} className="rounded-2xl bg-white border border-stroke p-8 text-center">
                <div className="mb-4 flex justify-center text-primary">{item.icon}</div>
                <h3 className="mb-2 text-lg font-bold text-black">{item.title}</h3>
                <p className="text-sm text-body-color leading-relaxed">{item.paragraph}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── TESTIMONIALS ── */}
      <section className="py-16 bg-white">
        <div className="container">
          <div className="text-center mb-12">
            <span className="inline-block mb-3 text-sm font-bold uppercase tracking-widest text-primary">Reviews</span>
            <h2 className="mb-5 text-3xl font-bold text-black sm:text-4xl">What Chicago-Area Homeowners Say</h2>
            <GoogleReviewsBadge />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {testimonialsData.map((t) => (
              <div key={t.id} className="rounded-2xl border border-stroke bg-gray-light/30 p-6">
                <div className="mb-3 text-primary">{"★".repeat(t.star)}</div>
                <p className="mb-4 text-sm text-body-color leading-relaxed">&ldquo;{t.content}&rdquo;</p>
                <p className="text-sm font-bold text-black">{t.name}</p>
                <p className="text-xs text-body-color">{t.designation}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SERVICE AREA — FULL LIST BY COUNTY ── */}
      <section className="py-16 bg-gray-light/40">
        <div className="container">
          <div className="text-center mb-10">
            <span className="inline-block mb-3 text-sm font-bold uppercase tracking-widest text-primary">Service Area</span>
            <h2 className="mb-4 text-3xl font-bold text-black sm:text-4xl">{resolvedAreaHeading}</h2>
            <p className="max-w-[600px] mx-auto text-base text-body-color">{areaSubheading}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
            {primaryCounties.map((c) => (
              <div key={c.county} className="rounded-2xl bg-white border-2 border-primary/20 p-6">
                <h3 className="mb-4 text-base font-bold text-black flex items-center gap-2">
                  <span className="flex h-2 w-2 rounded-full bg-primary" />
                  {c.county}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {c.cities.map((city) => {
                    const cityHref = resolveCityHref?.(city);
                    return cityHref ? (
                      <Link
                        key={city}
                        href={cityHref}
                        className="rounded-full border-2 border-primary/40 bg-primary/5 px-3 py-1 text-xs font-bold text-primary hover:bg-primary hover:text-white transition-colors"
                      >
                        {city} →
                      </Link>
                    ) : (
                      <span key={city} className="rounded-full border border-stroke bg-gray-light/50 px-3 py-1 text-xs font-medium text-black">
                        {city}
                      </span>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>

          <div className="rounded-2xl bg-white/60 border border-stroke p-6">
            <h3 className="mb-3 text-sm font-bold uppercase tracking-wider text-body-color">
              We Also Serve
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {secondaryCounties.map((c) => (
                <div key={c.county}>
                  <p className="mb-2 text-xs font-bold text-body-color">{c.county}</p>
                  <div className="flex flex-wrap gap-1.5">
                    {c.cities.map((city) => (
                      <span key={city} className="rounded-full bg-gray-light/60 px-2.5 py-0.5 text-[11px] text-body-color">
                        {city}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
            <p className="mt-4 text-xs text-body-color">
              Don&apos;t see your town? <Link href="/contact" className="font-bold text-primary hover:underline">Ask us</Link> — we likely still cover it.
            </p>
          </div>
        </div>
      </section>

      {/* ── FAQ ── */}
      {faqItems.length > 0 && (
        <section className="py-16 bg-white">
          <div className="container">
            <div className="max-w-3xl mx-auto">
              <div className="text-center mb-12">
                <span className="inline-block mb-3 text-sm font-bold uppercase tracking-widest text-primary">Questions</span>
                <h2 className="text-3xl font-bold text-black sm:text-4xl">{resolvedFaqHeading}</h2>
              </div>
              <div className="space-y-6">
                {faqItems.map((item) => (
                  <div key={item.q} className="rounded-xl bg-gray-light/30 border border-stroke/50 p-8">
                    <h3 className="mb-3 text-lg font-bold text-black">{item.q}</h3>
                    <p className="text-base font-medium leading-relaxed text-body-color">{item.a}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ── FINAL CTA + FORM ── */}
      <section id="quote-form" className="py-20 bg-[#1E232E]">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center max-w-[1000px] mx-auto">
            <div>
              <span className="inline-block mb-3 text-sm font-bold uppercase tracking-widest text-primary">
                Get Started
              </span>
              <h2 className="mb-4 text-3xl font-bold text-white sm:text-4xl leading-tight">
                Get Your Free {service.title} Quote
              </h2>
              <p className="mb-6 text-white/60 text-base leading-relaxed">
                Fill out the form and we&apos;ll respond within 2 hours with a no-obligation quote.
                First-time customers save 25%.
              </p>
              <div className="space-y-3">
                {["Licensed & insured in Illinois", "2-week satisfaction guarantee", "Eco-friendly, pet-safe products", "Serving Cook, Will & McHenry counties"].map((point) => (
                  <div key={point} className="flex items-center gap-3 text-sm text-white/70">
                    <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary text-white text-[10px] font-bold">✓</span>
                    {point}
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-2xl bg-white/5 border border-white/10 p-6 md:p-8">
              <QuoteLeadForm service={leadServiceName} source={source} thankYouPath={thankYouPath} />
            </div>
          </div>
        </div>
      </section>

      <StickyQuoteCTA headline={resolvedStickyHeadline} />
    </>
  );
}
