"use client";

import { useEffect } from "react";
import Link from "next/link";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // Log the real error to the console instead of only showing
    // the generic "Application error" message to visitors.
    console.error(error);
  }, [error]);

  return (
    <section className="relative z-10 flex min-h-screen items-center justify-center bg-[#1E232E] px-4 pt-24 text-center">
      <div className="max-w-[520px]">
        <span className="mb-4 inline-block text-sm font-bold uppercase tracking-widest text-primary">
          Something went wrong
        </span>
        <h1 className="mb-5 text-3xl font-bold text-white sm:text-4xl">
          Sorry, this page hit a snag
        </h1>
        <p className="mb-10 text-base leading-relaxed text-white/60">
          Please try again, or head back to the homepage. If the problem
          keeps happening, give us a call and we&apos;ll help you out.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-4">
          <button
            onClick={() => reset()}
            className="rounded-full bg-primary px-8 py-3 text-[14px] font-bold text-white transition-all hover:bg-primary/90"
          >
            Try Again
          </button>
          <Link
            href="/"
            className="rounded-full border border-white/25 px-8 py-3 text-[14px] font-bold text-white transition-colors hover:border-primary hover:text-primary"
          >
            Back to Homepage
          </Link>
        </div>
      </div>
    </section>
  );
}
