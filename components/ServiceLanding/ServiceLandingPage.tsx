import fs from "fs";
import path from "path";
import Image from "next/image";
import Link from "next/link";
import servicesData from "@/app/services/servicesData";
import testimonialsData from "@/components/Testimonials/testimonialsData";
import GoogleReviewsBadge from "@/components/Common/GoogleReviewsBadge";
import HeroStatsBar from "@/components/Common/HeroStatsBar";
import whyChooseUsData from "@/components/WhyChooseUs/whyChooseUsData";
import { FaqItem } from "@/app/faq/faqData";
import { allCities, totalCityCount } from "@/app/window-cleaning-chicago/countiesData";
import StickyQuoteCTA from "@/components/LeadForm/StickyQuoteCTA";
import HousecallProLeadForm from "@/components/LeadForm/HousecallProLeadForm";
import ProjectsMap from "@/components/ProjectsMap";
import ServiceArea from "@/components/Services/ServiceArea";
import { renderNumberAware } from "@/lib/renderNumberAware";

// Each before/after photo is half of a card, and cards sit two per row from
// the sm breakpoint up. Without `sizes`, next/image assumed 100vw and phones
// downloaded 750px-wide files for ~330px slots (PageSpeed: ~230 KiB wasted).
const BEFORE_AFTER_SIZES = "(min-width: 640px) 25vw, 50vw";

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
  /** H2 above the city service-area grid. */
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
  /** Optional link card to a relevant blog guide, shown below "What's Included". Omit to skip. */
  relatedPost?: {
    slug: string;
    title: string;
    excerpt: string;
  };
  /** Optional extra service block (e.g. a secondary ad keyword like "Gutter Repair"), shown below "What's Included". Omit to skip. */
  extraSection?: {
    eyebrow: string;
    heading: string;
    paragraph: string;
    points: string[];
    ctaLabel?: string;
  };
  /** Optional B2B block (office buildings, storefronts, property management). Omit to skip. */
  commercialSection?: {
    heading?: string;
    paragraph: string;
    points: string[];
    ctaLabel?: string;
    /** Real work-in-progress photo (e.g. a tech on a ladder) shown beside the copy. */
    image?: string;
    imageAlt?: string;
  };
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
  areaSubheading = `We regularly work in ${totalCityCount}+ towns across the Chicago area — don't see yours below? Ask us, we likely still cover it.`,
  faqHeading,
  faqItems,
  leadServiceName,
  source,
  thankYouPath,
  stickyHeadline,
  resolveCityHref,
  relatedPost,
  extraSection,
  commercialSection,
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
            <Image src={HERO_IMAGE} alt={pageTitle} fill sizes="100vw" className="object-cover" priority />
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

            {/* Real, computed Google rating — up front as social proof, not
                buried further down the page. */}
            <div className="mb-6">
              <GoogleReviewsBadge />
            </div>

            <div className="flex flex-wrap items-center gap-4 mb-7">
              <a
                href="#quote-form"
                className="btn-animate rounded-full bg-primary px-9 py-3.5 text-[15px] font-bold text-white hover:bg-primary/90 transition-all shadow-xl shadow-primary/30"
              >
                Get a Free Quote — {discountBadgeText} →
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

      {/* ── STATS BAR — floating card bridging hero → next section, with
          animated count-up numbers. Separate from the hero on purpose. ── */}
      <HeroStatsBar />

      {/* ── SERVICE AREA STRIP — same flat, no-county-headers component
          used on /services/[slug] pages, just pointed at the broader
          landing-page city list instead of the default North Shore one. ── */}
      <ServiceArea cities={allCities} />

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
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {service.subServices.slice(0, 8).map((sub, i) => (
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

      {/* ── EXTRA SERVICE BLOCK ── */}
      {extraSection && (
        <section className="py-16 bg-white">
          <div className="container">
            <div className="max-w-[720px] mx-auto flex flex-col items-center text-center">
              <span className="inline-block mb-3 text-sm font-bold uppercase tracking-widest text-primary">
                {extraSection.eyebrow}
              </span>
              <h2 className="mb-5 text-3xl font-bold text-black sm:text-4xl leading-tight">
                {extraSection.heading}
              </h2>
              <p className="mb-6 text-base leading-relaxed text-body-color">
                {extraSection.paragraph}
              </p>
              <ul className="space-y-3 mb-8 inline-block text-left">
                {extraSection.points.map((point, i) => (
                  <li key={i} className="flex items-start gap-3 text-base text-body-color">
                    <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary text-white text-[10px] font-bold">✓</span>
                    {point}
                  </li>
                ))}
              </ul>
              <a
                href="#quote-form"
                className="btn-animate inline-flex items-center gap-2 rounded-full bg-primary px-8 py-3.5 text-[15px] font-bold text-white hover:bg-primary/90 transition-all shadow-xl shadow-primary/30"
              >
                {extraSection.ctaLabel ?? "Get a Free Quote"} →
              </a>
            </div>
          </div>
        </section>
      )}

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

      {/* ── COMMERCIAL ── */}
      {commercialSection && (() => {
        const hasImage = Boolean(commercialSection.image && imageExists(commercialSection.image));
        return (
          <section className="py-16 bg-white">
            <div className="container">
              <div className={`grid grid-cols-1 gap-12 items-center ${hasImage ? "lg:grid-cols-2" : "max-w-[720px] mx-auto text-center"}`}>
                <div className={hasImage ? "" : "flex flex-col items-center"}>
                  <span className="inline-block mb-3 text-sm font-bold uppercase tracking-widest text-primary">
                    For Businesses
                  </span>
                  <h2 className="mb-5 text-3xl font-bold text-black sm:text-4xl leading-tight">
                    {commercialSection.heading ?? `Commercial ${service.title}`}
                  </h2>
                  <p className="mb-6 text-base leading-relaxed text-body-color">
                    {commercialSection.paragraph}
                  </p>
                  <ul className={`space-y-3 mb-8 ${hasImage ? "" : "inline-block text-left"}`}>
                    {commercialSection.points.map((point, i) => (
                      <li key={i} className="flex items-start gap-3 text-base text-body-color">
                        <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary text-white text-[10px] font-bold">✓</span>
                        {point}
                      </li>
                    ))}
                  </ul>
                  <a
                    href="#quote-form"
                    className="btn-animate inline-flex items-center gap-2 rounded-full bg-primary px-8 py-3.5 text-[15px] font-bold text-white hover:bg-primary/90 transition-all shadow-xl shadow-primary/30"
                  >
                    {commercialSection.ctaLabel ?? "Request a Commercial Quote"} →
                  </a>
                </div>

                {hasImage && (
                  <div className="relative aspect-[3/4] max-h-[640px] rounded-2xl overflow-hidden border-2 border-stroke shadow-one">
                    <Image
                      src={commercialSection.image as string}
                      alt={commercialSection.imageAlt ?? `${service.title} in progress on a commercial building`}
                      fill
                      sizes="(min-width: 1024px) 50vw, 100vw"
                      className="object-cover object-top"
                    />
                    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent p-5">
                      <p className="text-sm font-bold text-white">Licensed & insured — safe work at height, every job</p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </section>
        );
      })()}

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
                        <Image src={pair.after} alt={pair.label ?? service.title} fill sizes="(min-width: 640px) 50vw, 100vw" className="object-cover" />
                      </div>
                    ) : (
                      <div className="grid grid-cols-2">
                        <div className="relative h-[220px]">
                          <Image src={pair.before} alt="Before" fill sizes={BEFORE_AFTER_SIZES} className="object-cover" />
                          <span className="absolute top-2 left-2 rounded-full bg-black/60 px-2 py-0.5 text-[11px] font-bold text-white">Before</span>
                        </div>
                        <div className="relative h-[220px]">
                          <Image src={pair.after} alt="After" fill sizes={BEFORE_AFTER_SIZES} className="object-cover" />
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
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {whyChooseUsData.map((item) => (
              <div key={item.id} className="rounded-2xl bg-white border border-stroke p-8 text-center">
                <div className="mb-4 flex justify-center text-primary">{item.icon}</div>
                <h3 className="mb-2 text-lg font-bold text-black">
                  {renderNumberAware(item.title)}
                </h3>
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
            <h2 className="text-3xl font-bold text-black sm:text-4xl">What Chicago-Area Homeowners Say</h2>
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

      {/* ── SERVICE AREA — FULL LIST ── */}
      {/* Flat cloud of every town, no county headers — a wall of "Cook
          County / McHenry County / Will County" read as unusual/spammy on
          a landing page, plain city names read as a normal service list.
          Cities with a dedicated page (resolveCityHref) link out; the rest
          are plain chips. */}
      <section className="py-16 bg-gray-light/40">
        <div className="container">
          <div className="text-center mb-10">
            <span className="inline-block mb-3 text-sm font-bold uppercase tracking-widest text-primary">Service Area</span>
            <h2 className="mb-4 text-3xl font-bold text-black sm:text-4xl">{resolvedAreaHeading}</h2>
            <p className="max-w-[600px] mx-auto text-base text-body-color">{areaSubheading}</p>
          </div>

          <div className="rounded-2xl bg-white border-2 border-primary/20 p-6 md:p-8">
            <div className="flex flex-wrap gap-2">
              {allCities.map((city) => {
                const cityHref = resolveCityHref?.(city);
                return cityHref ? (
                  <Link
                    key={city}
                    href={cityHref}
                    className="rounded-full border-2 border-primary/40 bg-primary/5 px-3.5 py-1.5 text-sm font-bold text-primary hover:bg-primary hover:text-white transition-colors"
                  >
                    {city} →
                  </Link>
                ) : (
                  <span key={city} className="rounded-full border border-stroke bg-gray-light/50 px-3.5 py-1.5 text-sm font-medium text-black">
                    {city}
                  </span>
                );
              })}
            </div>
            <p className="mt-5 text-sm text-body-color">
              Don&apos;t see your town? <Link href="/contact" className="font-bold text-primary hover:underline">Ask us</Link> — we likely still cover it.
            </p>
          </div>
        </div>
      </section>

      {/* ── PROJECTS MAP ── */}
      <ProjectsMap />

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
                Get Your Free {leadServiceName} Quote
              </h2>
              <p className="mb-6 text-white/60 text-base leading-relaxed">
                Fill out the form and we&apos;ll respond within 2 hours with a no-obligation quote.
                First-time customers save 25%.
              </p>
              <div className="space-y-3">
                {["Licensed & insured in Illinois", "2-week satisfaction guarantee", "Eco-friendly, pet-safe products", "Serving Chicago and the surrounding suburbs"].map((point) => (
                  <div key={point} className="flex items-center gap-3 text-sm text-white/70">
                    <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary text-white text-[10px] font-bold">✓</span>
                    {point}
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-2xl bg-white/5 border border-white/10 p-6 md:p-8">
              <HousecallProLeadForm />
            </div>
          </div>
        </div>
      </section>

      <StickyQuoteCTA headline={resolvedStickyHeadline} />
    </>
  );
}
