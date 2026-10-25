import type { Metadata } from "next";
import Link from "next/link";

// Second trap link for click-fraud review (see app/offer/5290c948f4). Never
// linked from the site or listed in the sitemap — only handed to a suspected
// clicker. /admin/visits/ lists every IP that opens it next to its Google Ads
// click count. Prices are realistic market ranges so the page reads as a
// genuine price sheet.
export const metadata: Metadata = {
  title: "Permanent Lighting Installation Prices | EcoTouch Service",
  description:
    "Permanent LED roofline lighting installation prices for Chicago homes: per-foot pricing, package estimates, and what's included.",
  robots: { index: false, follow: false },
  alternates: { canonical: "https://ecotouchservice.com/holiday-lighting-chicago" },
};

const packages = [
  {
    name: "Front Elevation",
    footage: "80–120 ft",
    price: "$2,400 – $3,900",
    note: "Single-story front roofline, 1 zone",
  },
  {
    name: "Front + Garage",
    footage: "120–180 ft",
    price: "$3,600 – $5,600",
    note: "Most popular for Chicago bungalows & ranches",
    featured: true,
  },
  {
    name: "Full Perimeter",
    footage: "200–300 ft",
    price: "$5,800 – $9,500",
    note: "All sides, 2–4 zones, two-story homes",
  },
];

const lineItems = [
  ["Permanent LED track & RGBW pixels, installed", "$22 – $32 / linear ft"],
  ["Two-story / steep pitch surcharge", "+ $4 – $7 / linear ft"],
  ["Wi-Fi controller & app setup", "$450 – $750"],
  ["Additional zone (separate circuit)", "$150 – $250"],
  ["New exterior GFCI outlet (licensed electrician)", "$225 – $400"],
  ["Track color-matched to fascia / trim", "Included"],
  ["Design consultation & on-site measurement", "Free"],
];

const included = [
  "Low-profile aluminum track that blends into the fascia",
  "Programmable RGBW lights for every holiday and game day",
  "Phone app with schedules, scenes, and timers",
  "Rated for Chicago winters (-40°F to 140°F)",
  "5-year parts warranty, 2-year labor warranty",
  "Licensed & insured installation crew",
];

export default function PermanentLightingPricesPage() {
  return (
    <section className="bg-white pt-48 pb-24 md:pt-56">
      <div className="container mx-auto max-w-[960px] px-4">
        <div className="mb-12 border-b border-stroke pb-10">
          <span className="mb-4 inline-block text-sm font-bold uppercase tracking-widest text-primary">
            Price Sheet · 2026 Season
          </span>
          <h1 className="mb-4 text-3xl font-bold text-black md:text-4xl">Permanent Lighting Installation Prices</h1>
          <p className="max-w-[720px] text-base leading-relaxed text-body-color">
            Permanent LED roofline lighting stays up year-round and is controlled from your phone — no ladders every
            November. Pricing below is for homes in Chicago and Cook, Will & McHenry counties. Your final quote depends
            on measured footage, roof height, and the number of zones.
          </p>
        </div>

        <h2 className="mb-6 text-2xl font-bold text-black">Typical package pricing</h2>
        <div className="mb-14 grid gap-6 md:grid-cols-3">
          {packages.map((p) => (
            <div
              key={p.name}
              className={`rounded-lg border p-6 ${p.featured ? "border-primary shadow-lg" : "border-stroke"}`}
            >
              {p.featured && (
                <span className="mb-3 inline-block rounded-full bg-primary/10 px-3 py-1 text-xs font-bold text-primary">
                  Most popular
                </span>
              )}
              <h3 className="mb-1 text-lg font-bold text-black">{p.name}</h3>
              <p className="mb-4 text-sm text-body-color">{p.footage}</p>
              <p className="mb-3 text-2xl font-bold text-black">{p.price}</p>
              <p className="text-sm text-body-color">{p.note}</p>
            </div>
          ))}
        </div>

        <h2 className="mb-6 text-2xl font-bold text-black">Itemized pricing</h2>
        <div className="mb-14 overflow-x-auto rounded-lg border border-stroke">
          <table className="w-full border-collapse text-left">
            <tbody>
              {lineItems.map(([item, price]) => (
                <tr key={item} className="border-b border-stroke last:border-0">
                  <td className="p-4 text-body-color">{item}</td>
                  <td className="whitespace-nowrap p-4 text-right font-semibold text-black">{price}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <h2 className="mb-6 text-2xl font-bold text-black">What&apos;s included</h2>
        <ul className="mb-14 grid gap-3 md:grid-cols-2">
          {included.map((item) => (
            <li key={item} className="flex items-start gap-3 text-base text-body-color">
              <span className="mt-2 flex h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
              {item}
            </li>
          ))}
        </ul>

        <div className="rounded-lg bg-primary/5 p-8 text-center">
          <h2 className="mb-3 text-2xl font-bold text-black">Get an exact quote</h2>
          <p className="mb-6 text-body-color">
            We measure your roofline on site and send a fixed price — free, no obligation.
          </p>
          <Link
            href="/holiday-lighting-chicago"
            className="inline-block rounded-md bg-primary px-8 py-3 font-semibold text-white hover:bg-primary/90"
          >
            Request a Free Estimate
          </Link>
          <p className="mt-6 text-xs text-body-color">
            Prices are estimates for the 2026 season and may change. Permits, if required by your municipality, are
            billed at cost.
          </p>
        </div>
      </div>
    </section>
  );
}
