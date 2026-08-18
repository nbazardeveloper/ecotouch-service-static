import Link from "next/link";
import Image from "next/image";
import servicesData from "@/app/services/servicesData";
import SectionTitle from "@/components/Common/SectionTitle";

/**
 * Pulls every before/after pair already defined per service in
 * servicesData.ts — single source of truth, no duplicate images.
 *
 * All thumbnails use next/image with no `priority`, so they lazy-load by
 * default (explicit loading="lazy" set too, so it's not left implicit).
 */
export default function Gallery({
  limit,
  showViewAllLink = false,
  showTitle = true,
}: {
  /** Max number of before/after pairs to show (across all services). Omit for all. */
  limit?: number;
  showViewAllLink?: boolean;
  /** Set false when the page already has its own hero/heading right above
   *  this section (e.g. /gallery) — avoids repeating the same title twice. */
  showTitle?: boolean;
}) {
  // Skip photoGalleryOnly services (e.g. Holiday Lighting) — this gallery is
  // framed as a before/after comparison, and those services genuinely don't
  // have a "before" state to compare against.
  const allPairs = servicesData
    .filter((service) => !service.photoGalleryOnly)
    .flatMap((service) =>
      (service.beforeAfterImages ?? []).map((pair) => ({
        ...pair,
        serviceTitle: service.title,
        serviceSlug: service.slug,
      }))
    );

  const pairs = limit ? allPairs.slice(0, limit) : allPairs;

  return (
    <section id="gallery" className="py-16 md:py-20 lg:py-28 bg-[#F9FAFB]">
      <div className="container">
        {showTitle && (
          <SectionTitle
            center
            title="Our Work — Before & After"
            paragraph="Real results from real jobs across Chicago and the surrounding suburbs. No stock photos — every pair below is one of our own projects."
          />
        )}

        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 max-w-5xl mx-auto">
          {pairs.map((pair, i) => (
            <div key={i} className="overflow-hidden rounded-2xl border border-stroke bg-white shadow-one">
              <div className="flex items-center justify-between bg-[#1E232E] px-4 py-2">
                <p className="text-sm font-bold text-white">{pair.label ?? pair.serviceTitle}</p>
                <Link
                  href={`/services/${pair.serviceSlug}`}
                  className="text-[11px] font-bold text-primary hover:underline"
                >
                  {pair.serviceTitle}
                </Link>
              </div>
              <div className="grid grid-cols-2">
                <div className="relative h-[220px] sm:h-[260px] lg:h-[300px]">
                  <Image
                    src={pair.before}
                    alt={`${pair.serviceTitle} before`}
                    fill
                    loading="lazy"
                    className="object-cover"
                    sizes="(max-width: 640px) 50vw, (max-width: 1024px) 25vw, 16vw"
                  />
                  <span className="absolute top-2 left-2 rounded-full bg-black/60 px-2 py-0.5 text-[11px] font-bold text-white">
                    Before
                  </span>
                </div>
                <div className="relative h-[220px] sm:h-[260px] lg:h-[300px]">
                  <Image
                    src={pair.after}
                    alt={`${pair.serviceTitle} after`}
                    fill
                    loading="lazy"
                    className="object-cover"
                    sizes="(max-width: 640px) 50vw, (max-width: 1024px) 25vw, 16vw"
                  />
                  <span className="absolute top-2 right-2 rounded-full bg-primary px-2 py-0.5 text-[11px] font-bold text-white">
                    After
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {showViewAllLink && (
          <div className="mt-12 text-center">
            <Link
              href="/gallery"
              className="rounded-full bg-primary px-8 py-3 text-[14px] font-bold text-white hover:bg-primary/90 transition-all shadow-lg"
            >
              See the Full Gallery →
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
