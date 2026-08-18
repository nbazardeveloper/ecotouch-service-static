import React from "react";

/**
 * Splits text on numeric tokens (e.g. "8+", "5,000+") and wraps just those
 * tokens in the site's sans-serif body font instead of whatever font the
 * surrounding text inherits. Headings use a decorative serif (Cormorant)
 * with uppercase + wide tracking, which renders digits oddly — but
 * swapping the *whole* heading to a different font breaks visual harmony
 * with sibling headings that don't contain numbers. This keeps the rest
 * of the heading text in its original font and only "fixes" the digits.
 */
export function renderNumberAware(text: string): React.ReactNode[] {
  return text.split(/(\d[\d,]*\+?)/g).map((part, i) =>
    /^\d/.test(part) ? (
      <span key={i} className="font-sans font-normal tracking-normal">
        {part}
      </span>
    ) : (
      <React.Fragment key={i}>{part}</React.Fragment>
    )
  );
}
