import Link from "next/link";

export default function NotFound() {
  return (
    <section className="relative z-10 flex min-h-screen items-center justify-center bg-[#1E232E] px-4 pt-24 text-center">
      <div className="max-w-[520px]">
        <span className="mb-4 inline-block text-sm font-bold uppercase tracking-widest text-primary">
          404
        </span>
        <h1 className="mb-5 text-4xl font-bold text-white sm:text-5xl">
          Page not found
        </h1>
        <p className="mb-10 text-base leading-relaxed text-white/60">
          The page you were looking for doesn&apos;t exist or may have moved.
          Try one of the links below, or head back to the homepage.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-4">
          <Link
            href="/"
            className="rounded-full bg-primary px-8 py-3 text-[14px] font-bold text-white transition-all hover:bg-primary/90"
          >
            Back to Homepage
          </Link>
          <Link
            href="/contact"
            className="rounded-full border border-white/25 px-8 py-3 text-[14px] font-bold text-white transition-colors hover:border-primary hover:text-primary"
          >
            Contact Us
          </Link>
        </div>
      </div>
    </section>
  );
}
