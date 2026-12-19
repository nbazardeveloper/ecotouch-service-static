// City landing pages for pressure / power / soft washing at /pressure-washing/<slug>.
//
// Towns are the same ones as the window cleaning city pages (county and
// drive time are reused from ../window-cleaning/citiesData.ts), but the
// blurb and landmark are written separately and are about exterior
// washing (siding, driveways, decks, roofs), not windows — two pages for
// the same town must not carry the same text. Add one town per
// publishing run, and only write something genuinely true about the town;
// keep it general if unsure.

import windowCities from "@/app/window-cleaning/citiesData";

export type PressureCityEntry = {
  slug: string; // must match a slug in window-cleaning/citiesData.ts
  blurb: string;
  landmark: string;
};

export const pressureCityEntries: PressureCityEntry[] = [
  {
    slug: "crystal-lake",
    blurb:
      "Crystal Lake is our home base, so pressure washing and soft washing crews are in these neighborhoods all season. Shaded lots and homes near the lake tend to stay damp, which is where algae and mildew build up on vinyl siding, north-facing walls and concrete driveways.",
    landmark: "Crystal Lake & Main Beach",
  },
  {
    slug: "mchenry",
    blurb:
      "Homes near the Fox River in McHenry tend to stay damp, which encourages algae and mildew on siding, decks and patios. Soft washing handles siding gently, while concrete driveways, walkways and patios take a stronger pressure wash.",
    landmark: "Fox River & McHenry Dam",
  },
  {
    slug: "algonquin",
    blurb:
      "Algonquin has older homes near the historic downtown and newer construction closer to the Fox River, so surfaces vary from weathered concrete and older siding to newer vinyl and paver patios. We choose the pressure and method to match the surface instead of using one setting for everything.",
    landmark: "Historic Downtown Algonquin",
  },
  {
    slug: "cary",
    blurb:
      "Cary's tree-lined streets mean shade, falling leaves and slow-drying surfaces, which is where moss, algae and green film show up on roofs, siding and driveways. Seasonal house washing keeps that buildup from setting in.",
    landmark: "Fox River Grove border",
  },
  {
    slug: "woodstock",
    blurb:
      "Woodstock's historic square is surrounded by older homes where siding, wood porches, decks and fences need a gentler approach than a standard high-pressure wash. Soft washing and careful deck and fence prep washing suit these older surfaces.",
    landmark: "Historic Woodstock Square",
  },
  {
    slug: "lake-in-the-hills",
    blurb:
      "Much of Lake in the Hills is subdivision housing with vinyl siding, concrete driveways and paver or concrete patios, and homes near Woods Creek Lake stay damp longer. That is where algae, mildew and green film show up on siding and shaded walkways, so a gentle soft wash for the siding and a stronger pressure wash for the concrete is a good fit.",
    landmark: "Woods Creek Lake",
  },
  {
    slug: "huntley",
    blurb:
      "Much of Huntley is newer subdivision housing with vinyl siding, concrete driveways and sidewalks, and patios that are a few years to a couple of decades old. Algae and mildew show up on shaded siding, and driveways collect dirt and winter salt residue, so a gentle soft wash for the siding and a stronger pressure wash for the concrete is a practical combination.",
    landmark: "Huntley subdivisions & Route 47",
  },
];

export const pressureCities = pressureCityEntries.map((entry) => {
  const base = windowCities.find((c) => c.slug === entry.slug);
  if (!base) {
    throw new Error(`pressure-washing city "${entry.slug}" has no matching window-cleaning city`);
  }
  return { ...base, blurb: entry.blurb, landmark: entry.landmark };
});

export default pressureCities;
