"use client";

import { useState } from "react";
import Link from "next/link";
import { locations } from "@/lib/locations";

const INITIAL_COUNT = 10;

const ServiceArea = ({
  cities = locations,
}: {
  /** Override the default North Shore list — e.g. the broader county-based
   *  list used on the PPC landing pages. Always rendered as a flat list of
   *  city names, no county/region grouping — that's a deliberate call: a
   *  wall of county headers reads as spammy on a landing page, plain city
   *  names read as a real service area. */
  cities?: string[];
}) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const displayed = isExpanded ? cities : cities.slice(0, INITIAL_COUNT);
  const remaining = cities.length - INITIAL_COUNT;

  return (
    <section className="bg-white border-b border-stroke py-6">
      <div className="container">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-3">
          <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-primary/10 px-3.5 py-1.5 text-sm font-bold text-primary">
            📍 We service:
          </span>

          <div className="flex flex-wrap items-center gap-2">
            {displayed.map((city) => (
              <span
                key={city}
                className="rounded-full border border-stroke bg-gray-light/50 px-3 py-1 text-sm font-medium text-black"
              >
                {city}
              </span>
            ))}

            {!isExpanded && remaining > 0 && (
              <button
                onClick={() => setIsExpanded(true)}
                className="rounded-full px-3 py-1 text-sm font-bold text-primary hover:underline"
              >
                +{remaining} more →
              </button>
            )}
            {isExpanded && (
              <button
                onClick={() => setIsExpanded(false)}
                className="rounded-full px-3 py-1 text-sm font-bold text-primary hover:underline"
              >
                Show less ↑
              </button>
            )}
          </div>

          <span className="ml-auto text-sm text-body-color">
            Don&apos;t see your town?{" "}
            <Link href="/contact" className="font-bold text-primary hover:underline">
              Ask us
            </Link>{" "}
            — we likely still cover it.
          </span>
        </div>
      </div>
    </section>
  );
};

export default ServiceArea;
