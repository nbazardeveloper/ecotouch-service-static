import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import blogData from "../blogData";
import servicesData from "@/app/services/servicesData";
import BeforeAfterGallery from "@/components/Blog/BeforeAfterGallery";
import ServicesCTA from "@/components/Services/ServicesCTA";

export async function generateStaticParams() {
  return blogData.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = blogData.find((p) => p.slug === slug);
  if (!post) return { title: "Post Not Found" };
  return {
    title: post.metaTitle,
    description: post.metaDescription,
    keywords: post.keywords.join(", "),
    alternates: { canonical: `https://ecotouchservice.com/blog/${post.slug}` },
    robots: { index: true, follow: true },
  };
}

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

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = blogData.find((p) => p.slug === slug);
  if (!post) notFound();

  const relatedService = servicesData.find((s) => s.slug === post.relatedServiceSlug);

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.metaDescription,
    image: `https://ecotouchservice.com${post.coverImage}`,
    datePublished: post.publishDate,
    author: { "@type": "Organization", name: "EcoTouch Service" },
    publisher: { "@type": "Organization", name: "EcoTouch Service" },
    mainEntityOfPage: `https://ecotouchservice.com/blog/${post.slug}`,
  };

  const otherPosts = blogData.filter((p) => p.slug !== post.slug).slice(0, 3);

  return (
    <main className="pt-32">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />

      {/* HERO */}
      <section className="relative bg-[#1E232E] pt-8 pb-16 overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src={post.coverImage}
            alt={post.title}
            fill
            priority
            className="object-cover opacity-20"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#1E232E]/95 via-[#1E232E]/85 to-[#1E232E]/70" />
        </div>

        <div className="container relative z-10">
          <nav className="mb-8 flex items-center gap-2 text-[13px] text-white/40">
            <Link href="/" className="hover:text-white transition-colors">Home</Link>
            <span>/</span>
            <Link href="/blog" className="hover:text-white transition-colors">Blog</Link>
            <span>/</span>
            <span className="text-white/80">{post.category}</span>
          </nav>

          <div className="max-w-[720px]">
            <span className="inline-block mb-4 text-sm font-bold uppercase tracking-widest text-primary">
              {post.category}
            </span>
            <h1 className="mb-5 text-3xl font-bold text-white sm:text-4xl md:text-[44px] leading-tight">
              {post.title}
            </h1>
            <div className="flex items-center gap-4 text-sm text-white/60">
              <span>{formatDate(post.publishDate)}</span>
              <span>·</span>
              <span>{post.readTime}</span>
            </div>
          </div>
        </div>
      </section>

      {/* CONTENT */}
      <section className="py-16 bg-white">
        <div className="container">
          <div className="max-w-[720px] mx-auto">
            {post.sections.map((section, i) => (
              <div key={i} className="mb-10">
                <h2 className="mb-4 text-2xl font-bold text-black">{section.heading}</h2>
                {section.paragraphs.map((p, j) => (
                  <p key={j} className="mb-4 text-base leading-relaxed text-body-color">
                    {p}
                  </p>
                ))}
              </div>
            ))}

            <BeforeAfterGallery serviceSlug={post.relatedServiceSlug} />

            {/* INLINE CTA */}
            <div className="rounded-3xl bg-[#1E232E] p-10 text-center">
              <h3 className="mb-3 text-xl font-bold text-white">
                Need {relatedService?.title ?? "This Service"} in Chicago?
              </h3>
              <p className="mb-6 text-white/60 text-sm max-w-md mx-auto">
                We handle this exact job every week across Chicago and the surrounding suburbs.
                Free, no-obligation quotes.
              </p>
              <ServicesCTA inverted />
              {relatedService && (
                <Link
                  href={`/services/${relatedService.slug}`}
                  className="mt-6 inline-block text-sm font-bold text-primary hover:underline"
                >
                  See our {relatedService.title} service →
                </Link>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* MORE POSTS */}
      <section className="py-16 bg-[#F9FAFB]">
        <div className="container">
          <h2 className="mb-10 text-2xl font-bold text-black text-center">More Guides</h2>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-3 max-w-6xl mx-auto">
            {otherPosts.map((p) => (
              <Link
                key={p.slug}
                href={`/blog/${p.slug}`}
                className="group flex flex-col overflow-hidden rounded-2xl border border-stroke bg-white hover:border-primary transition-all duration-300"
              >
                <div className="relative h-[140px] w-full overflow-hidden">
                  <Image
                    src={p.coverImage}
                    alt={p.title}
                    fill
                    loading="lazy"
                    className="object-cover"
                    sizes="(max-width: 640px) 100vw, 33vw"
                  />
                </div>
                <div className="p-5">
                  <p className="text-sm font-bold text-black leading-snug group-hover:text-primary transition-colors">
                    {p.title}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
