"use client";

import { motion } from "framer-motion";

// Public "Embed on my site" src for the EcoTouch My Maps map (completed
// projects). If the map's mid ever changes (e.g. a new map is created),
// update this one constant — nothing else needs to change.
const MAP_EMBED_SRC =
  "https://www.google.com/maps/d/embed?mid=1qg0DBLQzROzhD5iVDGBS6esrYbx_tc0&ehbc=2E312F";
const MAP_VIEW_URL =
  "https://www.google.com/maps/d/viewer?mid=1qg0DBLQzROzhD5iVDGBS6esrYbx_tc0";

/**
 * Embeds the live Google My Maps map of completed projects as-is (an
 * iframe), rather than a custom map built from exported point data. Trade-
 * off made on purpose: this stays in sync automatically whenever a new pin
 * is added in My Maps, at the cost of Google's own map chrome/branding
 * inside the frame (can't be restyled — that's the Google Maps UI, not
 * ours) and no dark-mode tinting of the map tiles themselves.
 */
const ProjectsMap = () => {
  return (
    <section className="relative z-10 py-16 md:py-20 lg:py-28 bg-white overflow-hidden">
      <div className="container">
        <div className="max-w-[720px] mx-auto mb-12 text-center">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-block mb-4 text-sm font-bold uppercase tracking-widest text-primary"
          >
            Our Work, On the Map
          </motion.span>
          <h2 className="mb-4 text-3xl font-bold text-black dark:text-white sm:text-4xl md:text-[45px] leading-tight">
            Every Pin Is a <span className="text-primary">Completed Project</span>
          </h2>
          <p className="text-lg font-medium leading-relaxed text-body-color">
            An interactive map of jobs we&apos;ve actually completed across
            Chicago and the North Shore suburbs — real addresses we&apos;ve
            worked at, not just a coverage-area outline.
          </p>
        </div>

        <div className="relative mx-auto max-w-5xl overflow-hidden rounded-3xl border border-stroke shadow-one dark:border-white/10">
          <div className="relative w-full aspect-[4/3] sm:aspect-video">
            <iframe
              src={MAP_EMBED_SRC}
              title="Map of EcoTouch Service completed projects across Chicago and the North Shore suburbs"
              className="absolute inset-0 h-full w-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>

        <div className="mt-6 text-center">
          <a
            href={MAP_VIEW_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="text-base font-bold text-black hover:text-primary transition duration-300"
          >
            Open Full Map ↗
          </a>
        </div>
      </div>
    </section>
  );
};

export default ProjectsMap;
