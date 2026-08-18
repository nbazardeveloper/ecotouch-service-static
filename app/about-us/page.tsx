import { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About Us | EcoTouch Service – Exterior Cleaning Chicago",
  description: "Learn about EcoTouch Service — Chicago's trusted eco-friendly exterior cleaning company. Licensed, insured, 5-star rated. Serving Chicago & 30+ suburbs.",
  keywords: "about EcoTouch Service, exterior cleaning company Chicago, eco-friendly cleaning Chicago, window cleaning company Chicago North Shore, licensed insured cleaning service Illinois",
  alternates: { canonical: "https://ecotouchservice.com/about-us" },
  robots: { index: true, follow: true },
};

const SectionTitle = ({ title, paragraph }: { title: string; paragraph?: string }) => (
  <div className="mb-12 text-center mx-auto max-w-[640px]">
    <h2 className="mb-4">{title}</h2>
    {paragraph && (
      <p className="text-base font-medium leading-relaxed text-body-color md:text-lg">
        {paragraph}
      </p>
    )}
  </div>
);

const ValueCard = ({ icon, title, text }: { icon: string; title: string; text: string }) => (
  <div className="group rounded-xl bg-white p-8 shadow-one hover:shadow-two border border-stroke/50 flex flex-col items-center text-center hover:bg-primary transition-colors duration-300">
    <span className="text-4xl mb-4">{icon}</span>
    <h3 className="mb-3 text-xl font-bold text-black group-hover:text-white transition-colors duration-300">
      {title}
    </h3>
    <p className="text-base font-medium leading-relaxed text-body-color group-hover:text-white/80 transition-colors duration-300">
      {text}
    </p>
  </div>
);

export default function AboutPage() {
  return (
    <main className="pt-32">

      {/* HERO */}
      <section className="py-16 md:py-20 lg:py-28 bg-[#F9FAFB]">
        <div className="container">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="mb-6">About EcoTouch Service</h1>
            <p className="text-lg font-medium leading-relaxed text-body-color md:text-xl">
              Chicago's eco-friendly exterior cleaning experts — 8+ years in business
              and 5,000+ jobs completed. Fully licensed, 5-star rated — serving
              Chicago and 30+ surrounding suburbs.
            </p>
          </div>
        </div>
      </section>

      {/* WHO WE ARE */}
      <section className="py-16 md:py-20 lg:py-28 bg-white">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="mb-6">Who We Are</h2>
              <p className="text-base font-medium leading-relaxed text-body-color mb-4">
                EcoTouch Service was founded with one goal — to bring professional, reliable,
                and environmentally responsible exterior cleaning to homeowners and businesses
                across Chicago and the surrounding suburbs. Over more than 8 years, our team
                has completed 5,000+ projects — from window cleaning in Evanston
                to gutter services in Highland Park — building a reputation for quality
                you can see and trust you can count on.
              </p>
              <p className="text-base font-medium leading-relaxed text-body-color mb-4">
                We are fully licensed and insured in the state of Illinois. Every member of our
                team is trained to handle your property with care. Whether you need basic window
                cleaning, post-construction cleanup, or a full soft wash of your home's exterior,
                we bring the right tools and a commitment to getting it done right.
              </p>
              <p className="text-base font-medium leading-relaxed text-body-color">
                Our service area covers Chicago and more than 30 suburbs including
                Northbrook, Winnetka, Wilmette, Glenview, Lake Forest, Deerfield, Glencoe,
                Kenilworth, Lincolnshire, Buffalo Grove, and many more.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-6">
              {[
                { value: "8+", label: "Years In Business" },
                { value: "5,000+", label: "Jobs Completed" },
                { value: "5★", label: "Average Rating" },
                { value: "31+", label: "Areas Served" },
                { value: "2 Wk", label: "Guarantee" },
                { value: "100%", label: "Licensed & Insured" },
              ].map((stat) => (
                <div key={stat.label} className="rounded-xl bg-[#F9FAFB] border border-stroke/50 p-8 text-center">
                  <div className="text-4xl font-bold text-primary mb-2">{stat.value}</div>
                  <div className="text-sm font-semibold uppercase tracking-wider text-body-color">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* WHY ECO-FRIENDLY */}
      <section className="py-16 md:py-20 lg:py-28 bg-[#F9FAFB]">
        <div className="container">
          <SectionTitle
            title="Why Eco-Friendly Cleaning?"
            paragraph="Traditional cleaning products contain harsh chemicals that damage landscaping, contaminate waterways, and risk the health of your family and pets."
          />
          <div className="max-w-3xl mx-auto space-y-6 text-base font-medium leading-relaxed text-body-color">
            <p>
              At EcoTouch Service, we use only biodegradable, plant-based cleaning solutions
              that are tough on dirt but gentle on your home and the environment. Our soft washing
              technique uses low-pressure water combined with eco-safe solutions to safely clean
              siding, roofs, and delicate surfaces without causing damage.
            </p>
            <p>
              Choosing eco-friendly exterior cleaning is not just better for the planet — it is
              better for your home. Our methods extend the life of your siding, roof, and gutters
              by removing harmful mold, algae, and buildup without stripping protective coatings.
            </p>
          </div>
        </div>
      </section>

      {/* OUR VALUES */}
      <section className="py-16 md:py-20 lg:py-28 bg-white">
        <div className="container">
          <SectionTitle title="Our Values" />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <ValueCard icon="🌿" title="Eco-Responsibility" text="We use biodegradable products and water-efficient techniques on every job. Protecting Chicago's environment is as important to us as protecting your home." />
            <ValueCard icon="⭐" title="Quality First" text="Every job is inspected before we leave. We do not consider a job done until you are completely satisfied with the results." />
            <ValueCard icon="🤝" title="Honest Pricing" text="No hidden fees, no surprises. You receive a transparent quote upfront and pay exactly what was agreed — nothing more." />
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="py-16 md:py-20 lg:py-28 bg-[#F9FAFB]">
        <div className="container">
          <SectionTitle
            title="Our Services"
            paragraph="A full range of exterior cleaning and maintenance for residential and commercial properties across Chicago and the Surrounding Suburbs."
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
            {[
              { title: "Window Cleaning", path: "/services/window-cleaning", desc: "Interior & exterior, storm windows, skylights, hard water stains" },
              { title: "Gutter Services", path: "/services/gutter-services", desc: "Cleaning, repair, guards installation, downspout flushing" },
              { title: "Pressure & Soft Washing", path: "/services/pressure-soft-washing", desc: "Driveways, patios, siding, roofs, decks" },
              { title: "Deck & Fence Maintenance", path: "/services/deck-fence-maintenance", desc: "Cleaning, staining, sealing, and waterproofing" },
              { title: "Graffiti Removal", path: "/services/graffiti-removal", desc: "Fast removal with anti-graffiti coating option" },
              { title: "Solar Panel Cleaning", path: "/services/solar-panel-cleaning", desc: "Safe streak-free cleaning for maximum energy output" },
              { title: "Screen Replacement", path: "/services/screen-replacement", desc: "Window and door screen repair and replacement" },
              { title: "Holiday Lighting", path: "/services/holiday-lighting", desc: "Professional installation and removal" },
            ].map((svc) => (
              <Link key={svc.title} href={svc.path} className="group rounded-xl bg-white p-6 shadow-one hover:shadow-two border border-stroke/50 hover:border-primary transition-all duration-300">
                <h3 className="mb-2 text-base font-bold text-black group-hover:text-primary transition-colors duration-300">{svc.title}</h3>
                <p className="text-sm font-medium text-body-color leading-relaxed">{svc.desc}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* SERVICE AREA */}
      <section className="py-16 md:py-20 bg-white">
        <div className="container">
          <SectionTitle
            title="Serving Chicago & All Suburbs"
            paragraph="Based in Crystal Lake, IL, we proudly serve homeowners and businesses across the entire greater Chicago area."
          />
          <p className="text-center text-base font-medium text-body-color max-w-3xl mx-auto">
            Chicago, Northbrook, Highland Park, Winnetka, Wilmette, Glenview,
            Evanston, Lake Forest, Deerfield, Glencoe, Kenilworth, Lincolnshire, Buffalo Grove,
            Barrington, Vernon Hills, Libertyville, Palatine, Arlington Heights, Schaumburg, and more.
          </p>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 md:py-20 lg:py-28 bg-primary">
        <div className="container text-center">
          <h2 className="mb-6 text-white">Ready to Get Started?</h2>
          <p className="text-white/80 text-lg font-medium mb-10 max-w-xl mx-auto">
            Contact EcoTouch Service today for a free, no-obligation quote.
            We respond within 2 hours, Monday through Saturday.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="tel:+12244464506" className="rounded-full bg-white px-10 py-4 text-base font-bold text-primary hover:bg-white/90 transition-all duration-300 btn-animate">
              Call (224) 446-4506
            </a>
            <Link href="/contact" className="rounded-full border-2 border-white px-10 py-4 text-base font-bold text-white hover:bg-white hover:text-primary transition-all duration-300 btn-animate">
              Get a Free Quote
            </Link>
          </div>
        </div>
      </section>

    </main>
  );
}