import { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import blogData from "./blogData";

export const metadata: Metadata = {
  title: "Blog | Exterior Cleaning Tips for Chicago Homeowners | EcoTouch Service",
  description:
    "Practical guides on window cleaning, gutter maintenance, pressure washing, deck staining, and solar panel care for homeowners in Chicago and the North Shore suburbs.",
  keywords:
    "exterior cleaning tips Chicago, window cleaning guide, gutter cleaning tips, pressure washing guide, deck staining tips, solar panel cleaning tips",
  alternates: { canonical: "https://ecotouchservice.com/blog" },
  robots: { index: true, follow: true },
};

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    // publishDate is date-only ISO, which parses as UTC midnight — format in
    // UTC too, or US time zones render it as the previous day.
    timeZone: "UTC",
  });
}

export default function BlogIndexPage() {
  const posts = [...blogData].sort(
    (a, b) => new Date(b.publishDate).getTime() - new Date(a.publishDate).getTime()
  );

  return (
    <main className="pt-32">
      {/* HERO */}
      <section className="py-16 md:py-20 lg:py-28 bg-[#F9FAFB]">
        <div className="container">
          <div className="max-w-3xl mx-auto text-center">
            <span className="inline-block mb-4 text-sm font-bold uppercase tracking-widest text-primary">
              EcoTouch Blog
            </span>
            <h1 className="mb-6">Exterior Cleaning Tips &amp; Guides</h1>
            <p className="text-lg font-medium leading-relaxed text-body-color md:text-xl">
              Practical, no-nonsense advice on windows, gutters, pressure washing, decks, and solar panels —
              written for homeowners in Chicago and the surrounding suburbs.
            </p>
          </div>
        </div>
      </section>

      {/* POSTS GRID */}
      <section className="py-16 md:py-20 lg:py-28 bg-white">
        <div className="container">
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3 max-w-6xl mx-auto">
            {posts.map((post) => (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                className="group flex flex-col overflow-hidden rounded-2xl border border-stroke bg-white shadow-one hover:border-primary transition-all duration-300"
              >
                <div className="relative h-[200px] w-full overflow-hidden">
                  <Image
                    src={post.coverImage}
                    alt={post.title}
                    fill
                    loading="lazy"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <span className="mb-3 text-xs font-bold uppercase tracking-widest text-primary">
                    {post.category}
                  </span>
                  <h2 className="mb-3 text-lg font-bold text-black leading-snug group-hover:text-primary transition-colors">
                    {post.title}
                  </h2>
                  <p className="mb-4 flex-1 text-sm leading-relaxed text-body-color">
                    {post.excerpt}
                  </p>
                  <div className="flex items-center justify-between text-xs text-body-color/70 pt-4 border-t border-stroke">
                    <span>{formatDate(post.publishDate)}</span>
                    <span>{post.readTime}</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 md:py-20 lg:py-28 bg-primary">
        <div className="container text-center">
          <h2 className="mb-6 text-white">Ready to See the Difference?</h2>
          <p className="text-white/80 text-lg font-medium mb-10 max-w-xl mx-auto">
            Get a free, no-obligation quote for your property in Chicago or the surrounding suburbs.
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
