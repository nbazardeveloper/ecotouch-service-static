import Image from "next/image";
import servicesData from "@/app/services/servicesData";

/**
 * Reuses the same before/after photo pairs already defined per service in
 * servicesData.ts — no duplicate images, single source of truth.
 *
 * Lazy loading: next/image lazy-loads by default as long as `priority` is
 * not set (it isn't, here on purpose — this gallery is below the fold on
 * every blog post). `loading="lazy"` is also set explicitly so it's not
 * relying on the default silently.
 */
export default function BeforeAfterGallery({ serviceSlug }: { serviceSlug: string }) {
  const service = servicesData.find((s) => s.slug === serviceSlug);
  const pairs = service?.beforeAfterImages?.filter((pair) => pair.before !== pair.after);

  if (!pairs || pairs.length === 0) return null;

  return (
    <div className="my-12">
      <span className="inline-block mb-1 text-sm font-bold uppercase tracking-widest text-primary">
        Real Results
      </span>
      <h2 className="mb-6 text-2xl font-bold text-black">Before &amp; After</h2>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {pairs.map((pair, i) => (
          <div key={i} className="overflow-hidden rounded-2xl border border-stroke shadow-one">
            {pair.label && (
              <div className="bg-[#1E232E] px-4 py-2">
                <p className="text-sm font-bold text-white">{pair.label}</p>
              </div>
            )}
            <div className="grid grid-cols-2">
              <div className="relative h-[160px] sm:h-[200px]">
                <Image
                  src={pair.before}
                  alt={`${service?.title ?? "Service"} before`}
                  fill
                  loading="lazy"
                  className="object-cover"
                  sizes="(max-width: 640px) 50vw, 25vw"
                />
                <span className="absolute top-2 left-2 rounded-full bg-black/60 px-2 py-0.5 text-[11px] font-bold text-white">
                  Before
                </span>
              </div>
              <div className="relative h-[160px] sm:h-[200px]">
                <Image
                  src={pair.after}
                  alt={`${service?.title ?? "Service"} after`}
                  fill
                  loading="lazy"
                  className="object-cover"
                  sizes="(max-width: 640px) 50vw, 25vw"
                />
                <span className="absolute top-2 right-2 rounded-full bg-primary px-2 py-0.5 text-[11px] font-bold text-white">
                  After
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
