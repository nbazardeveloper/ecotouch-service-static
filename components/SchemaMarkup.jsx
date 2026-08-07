// components/SchemaMarkup.jsx
// Вставь этот компонент в _app.js или layout.js (Next.js)
// Пример: <SchemaMarkup />  внутри <Head> или прямо в <body>

export default function SchemaMarkup() {
  const localBusiness = {
    "@context": "https://schema.org",
    "@type": "HomeAndConstructionBusiness",
    "name": "EcoTouch Service",
    "image": "https://ecotouchservice.com/images/logo/logo.webp",
    "url": "https://ecotouchservice.com",
    "telephone": "+12244464506",
    "email": "ecotouchservicecom@gmail.com",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "1202 Williamsbury Dr",
      "addressLocality": "Crystal Lake",
      "addressRegion": "IL",
      "postalCode": "60012",
      "addressCountry": "US"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": 42.2675872,
      "longitude": -88.2754916
    },
    "openingHoursSpecification": [
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": ["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"],
        "opens": "08:00",
        "closes": "19:00"
      }
    ],
    "areaServed": [
      "Chicago", "Northbrook", "Highland Park", "Winnetka", "Wilmette",
      "Glenview", "Evanston", "Lake Forest", "Deerfield", "Glencoe",
      "Kenilworth", "Lincolnshire", "Buffalo Grove"
    ],
    "priceRange": "$$",
    "description": "Professional eco-friendly exterior cleaning services in Chicago and surrounding suburbs. Window cleaning, gutter services, pressure washing, soft washing, deck maintenance, and more.",
    "hasOfferCatalog": {
      "@type": "OfferCatalog",
      "name": "Exterior Cleaning Services",
      "itemListElement": [
        { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Window Cleaning" } },
        { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Gutter Cleaning" } },
        { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Pressure Washing" } },
        { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Soft Washing" } },
        { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Deck & Fence Maintenance" } },
        { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Graffiti Removal" } },
        { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Solar Panel Cleaning" } },
        { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Holiday Lighting" } }
      ]
    }
    // aggregateRating removed: it was hardcoded (5.0 / 47 reviews) with no
    // verifiable source (no linked Google/Yelp reviews). Google's structured
    // data guidelines treat unverifiable self-serving ratings as spam and can
    // deny rich results or trigger a manual action. Re-add this once real
    // reviews are pulled in from Google Business Profile / another verifiable
    // source, with the numbers computed from actual review data.
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "Do you offer eco-friendly cleaning services?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes, we use biodegradable, eco-friendly cleaning solutions that are safe for your family, pets, and landscaping."
        }
      },
      {
        "@type": "Question",
        "name": "What areas do you serve in Chicago?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "We serve Chicago North Side and 30+ suburbs including Northbrook, Evanston, Highland Park, Winnetka, Wilmette, Glenview, Lake Forest, Deerfield, Glencoe, and more."
        }
      },
      {
        "@type": "Question",
        "name": "Do you offer a satisfaction guarantee?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes, every job comes with a 2-week satisfaction guarantee. If something needs attention, we come back and fix it at no charge."
        }
      },
      {
        "@type": "Question",
        "name": "How do I get a free quote?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "You can request a free quote by filling out the form on our website or calling us at (224) 446-4506. We respond within 2 hours."
        }
      }
    ]
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusiness) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
    </>
  );
}