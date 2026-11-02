export type SubService = {
  title: string;
  description: string;
  slug: string;
};

export type Service = {
  id: number;
  slug: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  metaTitle: string;
  metaDescription: string;
  heroImage: string;
  heroImagePosition?: string;
  icon: string;
  features: string[];
  subServices?: SubService[];
  beforeAfterImages?: { before: string; after: string; label?: string }[];
  startingPrice?: string;
  /**
   * When true, `beforeAfterImages` is used as a plain photo showcase instead
   * of a before/after comparison (no "Before"/"After" badges). Use this for
   * services where there's no real "before" state to show — e.g. holiday
   * lighting installs are new decoration, not a restoration, so both photos
   * in each pair are genuinely "after" shots.
   */
  photoGalleryOnly?: boolean;
};

const servicesData: Service[] = [
  {
    id: 1,
    slug: "window-cleaning",
    title: "Window Cleaning",
    shortDescription: "When it comes to your home or business, clean windows make a huge difference. Professional equipment and purified water systems for streak-free results.",
    fullDescription: "When it comes to your home or business, clean windows make a huge difference. At our company, we focus on quality, reliability, and professional service.\n\nWe use professional equipment and safe cleaning methods to leave your windows spotless, streak-free, and shining. Our team pays attention to every detail and treats your property with care.\n\nClean windows improve the appearance of your property, bring more natural light inside, and help maintain the value of your home or business.",
    metaTitle: "Professional Window Cleaning Services | Chicago North Shore | EcoTouch",
    metaDescription: "Expert window cleaning services in Chicago and surrounding suburbs. Residential & commercial. Streak-free results guaranteed. Get a free quote today.",
    heroImage: "/images/hero/landing-windows.webp",
    icon: "/images/services/window-cleaning/icon.svg",
    startingPrice: "$149",
  
    features: [
      "✔ Experienced and reliable service",
      "✔ Professional equipment and purified water systems",
      "✔ Safe cleaning for your home and windows",
      "✔ Friendly customer service",
      "✔ Serving Chicago and all surrounding suburbs",
    ],
    subServices: [
      { title: "Basic Window Cleaning", description: "Standard interior and exterior window cleaning.", slug: "basic" },
      { title: "Detailing Window Cleaning", description: "Deep clean with frame, sill, and track cleaning.", slug: "detailing" },
      { title: "Storm Window Cleaning", description: "Full disassembly and cleaning of storm window units.", slug: "storm" },
      { title: "Screen Cleaning", description: "Removal, cleaning, and reinstallation of all screens.", slug: "screen" },
      { title: "Post Construction Window Cleaning", description: "Removing paint, stucco, and construction debris.", slug: "post-construction" },
      { title: "Skylight Cleaning", description: "Safe interior and exterior skylight cleaning.", slug: "skylight" },
      { title: "Window Well Cleaning", description: "Full window well debris removal and cleaning.", slug: "window-well" },
      { title: "Mirrors", description: "Streak-free mirror cleaning for all sizes.", slug: "mirrors" },
      { title: "Chandeliers", description: "Careful cleaning of all chandelier types.", slug: "chandeliers" },
      { title: "Exterior Lighting Fixtures", description: "Cleaning of all outdoor light fixtures.", slug: "exterior-lighting" },
      { title: "Tint Removal", description: "Safe removal of window tint film.", slug: "tint-removal" },
      { title: "Scratch Removal", description: "Professional glass scratch buffing and repair.", slug: "scratch-removal" },
      { title: "Hard Water Stain Removal", description: "Removal of mineral deposits and hard water stains.", slug: "hard-water-stain" },
    ],
    beforeAfterImages: [
      { before: "/images/services/window-cleaning/before-1.webp", after: "/images/services/window-cleaning/after-1.webp", label: "Residential Windows" },
      { before: "/images/services/window-cleaning/before-2.webp", after: "/images/services/window-cleaning/after-2.webp", label: "Hard Water Stains" },
    ],
  },

  {
    id: 2,
    slug: "gutter-services",
    title: "Gutter Services",
    shortDescription: "Your gutters play a critical role in protecting your home from water damage. Professional gutter cleaning ensures your gutters and downspouts are completely clear.",
    fullDescription: "Your gutters play a critical role in protecting your home from water damage. When gutters become clogged with leaves, dirt, and debris, water can overflow and cause serious problems for your roof, siding, foundation, and landscaping.\n\nOur professional gutter cleaning service ensures your gutters and downspouts are completely clear and working properly.\n\nRegular gutter cleaning is one of the easiest and most affordable ways to protect your property. Our team provides thorough, safe, and reliable gutter cleaning so your home stays protected year-round.",
    metaTitle: "Gutter Cleaning & Repair Services | Chicago North Shore | EcoTouch",
    metaDescription: "Professional gutter cleaning, repair, and installation in Chicago and surrounding suburbs. Protect your home from water damage. Free estimates.",
    heroImage: "/images/hero/GutterCleaning.webp",
    icon: "/images/services/gutter-services/icon.svg",
    startingPrice: "$129",
   
    features: [
      "Rainwater flows properly through the gutter system",
      "Your roof and siding stay protected",
      "The risk of leaks and foundation damage is reduced",
      "Your home looks cleaner and better maintained",
      "You avoid costly repairs in the future",
    ],
    subServices: [
      { title: "Seasonal Roof Cleaning", description: "Remove moss, algae, and debris from your roof.", slug: "seasonal-roof-cleaning" },
      { title: "Gutter Cleaning", description: "Complete gutter and downspout cleaning.", slug: "gutter-cleaning" },
      { title: "Gutter Drain Cleaning", description: "High-pressure flush of clogged drain lines.", slug: "gutter-drain-cleaning" },
      { title: "Gutter Repair", description: "Fixing leaks, sagging, and damaged sections.", slug: "gutter-repair" },
      { title: "Gutter & Downspout Installation", description: "New gutter system installation.", slug: "downspout-installation" },
      { title: "Gutter Guards Installation", description: "Leaf guard and gutter protection systems.", slug: "gutter-guards" },
      { title: "Bird Nest Removal", description: "Safe and humane removal of bird nests.", slug: "bird-nest-removal" },
      { title: "Bird Spikes Installation", description: "Deterrent spikes to prevent future nesting.", slug: "bird-spikes" },
    ],
    beforeAfterImages: [
      { before: "/images/services/gutter-services/before-1.webp", after: "/images/services/gutter-services/after-1.webp", label: "Clogged Gutters" },
      // { before: "/images/services/gutter-services/before-2.webp", after: "/images/services/gutter-services/after-2.webp", label: "Gutter Repair" },
    ],
  },

  {
    id: 3,
    slug: "pressure-soft-washing",
    title: "Pressure & Soft Washing",
    shortDescription: "We focus on efficiency, quality, and professional results. Restore the clean and fresh appearance of your property quickly and safely.",
    fullDescription: "We focus on efficiency, quality, and professional results. Our goal is to restore the clean and fresh appearance of your property quickly and safely.\n\nOur team uses professional pressure washing and soft washing equipment to remove dirt, algae, mold, mildew, and stains from exterior surfaces.\n\nAfter professional pressure washing, your property will look significantly cleaner and newer. Professional exterior cleaning helps protect your property and keeps it looking fresh for a long time.",
    metaTitle: "Pressure Washing & Soft Washing Services | Chicago | EcoTouch",
    metaDescription: "Professional pressure washing and soft washing in Chicago suburbs. Driveways, vinyl siding, roofs, decks, patios. Eco-friendly. Free estimates.",
    heroImage: "/images/hero/PressureSoftWashing.webp",
    icon: "/images/services/pressure-soft-washing/icon.svg",
    startingPrice: "$199",
   
    features: [
      "✨ Removal of dirt, stains, algae, and mildew",
      "✨ Brighter and cleaner vinyl siding, driveways, and patios",
      "✨ Improved curb appeal and property value",
      "✨ Safer surfaces with less slippery mold and algae",
      "✨ Your home exterior looks almost like new",
    ],
    subServices: [
      { title: "House Soft Washing", description: "Gentle whole-house exterior cleaning.", slug: "house-soft-washing" },
      { title: "Roof Soft Washing", description: "Safe low-pressure roof algae and moss removal.", slug: "roof-soft-washing" },
      { title: "Driveway, Sidewalk & Patio Washing", description: "High-pressure cleaning of concrete, paver, and patio surfaces.", slug: "driveway-sidewalk" },
      { title: "Deck & Fence Washing", description: "Prep washing before staining or sealing.", slug: "deck-fence-washing" },
    ],
    beforeAfterImages: [
      { before: "/images/services/pressure-soft-washing/before-1.webp", after: "/images/services/pressure-soft-washing/after-1.webp", label: "Driveway" },
      { before: "/images/services/pressure-soft-washing/before-2.webp", after: "/images/services/pressure-soft-washing/after-2.webp", label: "House Siding" },
       { before: "/images/services/pressure-soft-washing/before-3.webp", after: "/images/services/pressure-soft-washing/after-3.webp", label: "Driveway" },
      { before: "/images/services/pressure-soft-washing/before-4.webp", after: "/images/services/pressure-soft-washing/after-4.webp", label: "House Siding" },
       { before: "/images/services/pressure-soft-washing/before-5.webp", after: "/images/services/pressure-soft-washing/after-5.webp", label: "Driveway" },
      { before: "/images/services/pressure-soft-washing/before-6.webp", after: "/images/services/pressure-soft-washing/after-6.webp", label: "House Siding" },
      { before: "/images/services/pressure-soft-washing/before-7.webp", after: "/images/services/pressure-soft-washing/after-7.webp", label: "Flagstone Patio" },
    ],
  },

  {
    id: 4,
    slug: "deck-fence-maintenance",
    title: "Deck & Fence Maintenance",
    shortDescription: "Your deck and fence are some of the first things people notice about your home. We restore beauty and protect your wood from long-term damage.",
    fullDescription: "Your deck and fence are some of the first things people notice about your home. Over time, sun, rain, snow, and moisture can cause wood to fade, crack, rot, and lose its strength. Without proper maintenance, small problems quickly turn into expensive repairs.\n\nOur professional deck and fence services restore the beauty of your outdoor space while protecting your wood from long-term damage. We use proven methods, professional equipment, and high-quality products to deliver long-lasting results.\n\nYour deck and fence deserve professional care. Let us help you keep them strong, beautiful, and protected year after year.",
    metaTitle: "Deck & Fence Maintenance, Staining & Repair | Chicago | EcoTouch",
    metaDescription: "Professional deck and fence repair, staining, painting, and sealing in Chicago suburbs. Restore your outdoor spaces. Free estimates.",
    heroImage: "/images/hero/DeckFenceMaintenance.webp",
    icon: "/images/services/deck-fence-maintenance/icon.svg",
    startingPrice: "$299",
  
    features: [
      "Deck & fence repair and restoration",
      "Staining and painting",
      "Waterproofing and sealing",
      "Stone & paver sealing",
      "Prep washing included",
      "UV protection coatings",
    ],
    subServices: [
      {
        title: "Repair & Restoration",
        description: "Loose boards, cracks, weather damage, and worn surfaces can make your deck or fence unsafe and unattractive. Our repair and restoration service brings damaged wood back to life, strengthens the structure, and restores the original appearance of your deck or fence.",
        slug: "repair-restoration",
      },
      {
        title: "Painting & Staining",
        description: "A professional paint or stain not only enhances the natural beauty of wood but also provides essential protection from sun exposure and moisture. We apply high-quality coatings that penetrate deep into the wood, delivering rich color and durable protection.",
        slug: "painting-staining",
      },
      {
        title: "Sealing & Waterproofing",
        description: "Water is the biggest enemy of wood. Our professional sealing and waterproofing treatments create a powerful protective barrier that prevents moisture penetration, reduces cracking, and significantly extends the life of your deck and fence.",
        slug: "sealing-waterproofing",
      },
      {
        title: "Stone & Paver Polymeric Sanding & Sealing",
        description: "Professional polymeric sanding and sealing that stabilizes pavers, prevents weeds, and protects your stone surfaces for years.",
        slug: "paver-sealing",
      },
    ],
    beforeAfterImages: [
      { before: "/images/services/deck-fence-maintenance/before-1.webp", after: "/images/services/deck-fence-maintenance/after-1.webp", label: "Deck Staining" },
      { before: "/images/services/deck-fence-maintenance/before-2.webp", after: "/images/services/deck-fence-maintenance/after-2.webp", label: "Deck Staining" },
      { before: "/images/services/deck-fence-maintenance/before-3.webp", after: "/images/services/deck-fence-maintenance/after-3.webp", label: "Deck Staining" },
      { before: "/images/services/deck-fence-maintenance/before-4.webp", after: "/images/services/deck-fence-maintenance/after-4.webp", label: "Deck Staining" },
    ],
  },

  {
    id: 5,
    slug: "graffiti-removal",
    title: "Graffiti Removal",
    shortDescription: "Unwanted graffiti can quickly damage the appearance and reputation of your property. We restore the clean, professional image of your property.",
    fullDescription: "Unwanted graffiti can quickly damage the appearance and reputation of your property. Whether it appears on a commercial building, storefront, parking garage, or residential complex, graffiti creates a negative impression and can make a location look neglected or unsafe.\n\nOur team uses specialized cleaning solutions and professional-grade pressure washing equipment designed to remove paint, markers, and other graffiti materials without damaging the underlying surface.\n\nWe carefully adjust our cleaning method depending on the surface type. Our goal is not just to remove graffiti — but to restore the clean, professional image of your property.\n\nWhen needed, we can also provide anti-graffiti protective coatings that make future graffiti much easier to remove.",
    metaTitle: "Graffiti Removal Services | Chicago & Suburbs | EcoTouch",
    metaDescription: "Professional graffiti removal in Chicago and surrounding suburbs. Brick, concrete, metal surfaces. Anti-graffiti coatings available. Fast response.",
    heroImage: "/images/hero/GraffitiRemoval.webp",
    icon: "/images/services/graffiti-removal/icon.svg",
    startingPrice: "$299",
  
    features: [
      "Surfaces: Brick, Concrete, Stone, Metal, Glass, Painted surfaces, Stucco and siding",
      "Maintain a clean and professional appearance",
      "Protect your property value",
      "Prevent additional vandalism",
      "Create a safer and more welcoming environment",
      "Anti-graffiti protective coatings available",
    ],
    subServices: [
      {
        title: "Graffiti Removal",
        description: "Complete removal from any surface type including brick, concrete, stone, metal, glass, painted surfaces, and stucco.",
        slug: "removal",
      },
      {
        title: "Surface Restoration",
        description: "Repainting and restoration after removal to bring your property back to its original condition.",
        slug: "surface-restoration",
      },
      {
        title: "Anti-Graffiti Protective Coating",
        description: "Invisible coating that makes future graffiti much easier to remove.",
        slug: "protective-coating",
      },
    ],
    beforeAfterImages: [
      { before: "/images/services/graffiti-removal/before-1.webp", after: "/images/services/graffiti-removal/after-1.webp", label: "Graffiti Removal" },
      { before: "/images/services/graffiti-removal/before-2.webp", after: "/images/services/graffiti-removal/after-2.webp", label: "Graffiti Removal" },
       { before: "/images/services/graffiti-removal/before-3.webp", after: "/images/services/graffiti-removal/after-3.webp", label: "Graffiti Removal" },
    ],
  },

  {
    id: 6,
    slug: "solar-panel-cleaning",
    title: "Solar Panel Cleaning",
    shortDescription: "Maximize your solar panel efficiency with professional cleaning. Dirty panels can lose up to 30% of output.",
    fullDescription: "Dust, bird droppings, and pollen buildup significantly reduce solar panel efficiency. Our purified water cleaning system removes all contaminants without chemicals, leaving panels spotless and maximizing energy production.",
    metaTitle: "Solar Panel Cleaning Services | Chicago North Shore | EcoTouch",
    metaDescription: "Professional solar panel cleaning in Chicago and suburbs. Increase efficiency by up to 30%. Purified water, no chemicals. Free estimates.",
    heroImage: "/images/hero/SolarPanelCleaning.webp",
    icon: "/images/services/solar-panel-cleaning/icon.svg",
    startingPrice: "$99",
  
    features: [
      "Increased Power Output: cleaning can lead to a 26% increase in power for dirty panels",
      "Improved Efficiency: removes contaminants that block sunlight, with gains of up to 35% in high-dust regions",
      "Extends Panel Life: prevents dirt buildup that can cause hot spots (localized overheating)",
      "Maintains Optimal Performance: keeps panels running at near-peak capacity, especially in dry, non-rainy seasons",
    ],
    beforeAfterImages: [
      { before: "/images/services/solar-panel-cleaning/before-1.webp", after: "/images/services/solar-panel-cleaning/after-1.webp", label: "Solar Panels" },
      { before: "/images/services/solar-panel-cleaning/before-2.webp", after: "/images/services/solar-panel-cleaning/after-2.webp", label: "Solar Panels" },
    ],
  },

  {
    id: 7,
    slug: "holiday-lighting",
    title: "Holiday & Permanent Lighting",
    shortDescription: "Professional installation of holiday and permanent outdoor lighting. We handle everything from design and installation to maintenance and seasonal removal.",
    fullDescription: "We provide professional installation of holiday and permanent outdoor lighting for residential and commercial properties. Our team handles the entire process — from design and installation to maintenance and seasonal removal.\n\nOur goal is to create clean, elegant, and safe lighting displays that enhance the appearance of your home or business.",
    metaTitle: "Holiday & Permanent Lighting Installation | Chicago | EcoTouch",
    metaDescription: "Professional holiday lighting installation and takedown in Chicago suburbs. Custom designs, permanent lighting solutions. Free estimates.",
    heroImage: "/images/hero/HolidayPermanentLighting.webp",
    icon: "/images/services/holiday-lighting/icon.svg",
    startingPrice: "$299",
    // No genuine "before" state for a new lights install — both photos in
    // each pair are really "after" shots, so render as a plain showcase
    // instead of a misleading Before/After comparison.
    photoGalleryOnly: true,

    features: [
      "Custom lighting design",
      "Professional installation & takedown",
      "Storage between seasons",
      "LED energy-efficient options",
      "Permanent year-round lighting",
      "Commercial & residential",
    ],
    subServices: [
      {
        title: "Christmas Lights Installation",
        description: "Professional seasonal installation including custom lighting design, professional installation, secure electrical setup, timer configuration, maintenance during the season, and post-holiday removal. This service allows homeowners to enjoy a festive display without the time, risk, or effort of installing lights themselves.",
        slug: "christmas-lights",
      },
      {
        title: "Roofline Lighting",
        description: "Installation of lights along rooflines, gutters, and architectural edges of the house to create a clean and classic holiday outline. Commonly installed using professional outdoor LED C7 or C9 bulbs designed for durability and visibility.",
        slug: "roofline-lighting",
      },
      {
        title: "Tree & Landscape Lighting",
        description: "Holiday lighting for outdoor landscape elements such as trees, bushes, walkways, and garden features. This type of lighting adds depth and enhances the overall appearance of the property.",
        slug: "landscape-lighting",
      },
      {
        title: "Permanent Outdoor Lighting",
        description: "Permanent LED lighting systems installed along the roofline, controlled through a mobile app to display different colors and patterns for Christmas, Halloween, Independence Day, parties, and everyday architectural accent lighting.",
        slug: "permanent-lighting",
      },
    ],
    beforeAfterImages: [
      { before: "/images/services/holiday-lighting/after-1.webp", after: "/images/services/holiday-lighting/after-2.webp", label: "Holiday Display" },
      { before: "/images/services/holiday-lighting/after-3.webp", after: "/images/services/holiday-lighting/after-4.webp", label: "Holiday Display" },
    ],
  },

  {
    id: 8,
    slug: "gutter-guards-installation",
    title: "Gutter Guards Installation",
    shortDescription: "New gutter system installation for lasting protection. Seamless gutters custom-fitted to your home.",
    fullDescription: "We install seamless aluminum and copper gutters custom-fabricated on-site for a perfect fit. Our installations include proper slope calculation, secure fastening, and downspout placement to ensure optimal water drainage away from your foundation.",
    metaTitle: "Gutter Guards Installation | Chicago | EcoTouch",
    metaDescription: "Professional gutter guards installation in Chicago and suburbs. Aluminum and copper options. Custom fabricated on-site. Free estimates.",
    // Only one installed-guards photo so far, with no real "before" shot.
    photoGalleryOnly: true,
    heroImage: "/images/services/gutter-guards-installation/before-after-1.webp",
    icon: "/images/services/gutter-guards-installation/icon.svg",
    startingPrice: "$499",
    
    features: [
      "Seamless gutters custom-fabricated on-site",
      "Aluminum and copper options",
      "Proper slope and drainage engineering",
      "Downspout placement optimization",
      "10-year workmanship warranty",
      "Gutter guard options available",
    ],
    beforeAfterImages: [
      { before: "/images/services/gutter-guards-installation/before-after-1.webp", after: "/images/services/gutter-guards-installation/before-after-1.webp", label: "New Installation" },
    ],
  },

  {
    id: 9,
    slug: "screen-replacement",
    title: "Window & Door Screen Repair & Replacement",
    shortDescription: "Torn or bent window screens? We repair and replace window and door screens, restoring protection, ventilation, and the look of your windows.",
    fullDescription: "Damaged window screens are more than just an aesthetic problem. Torn or worn screens allow insects, dust, and debris to enter your home, reducing comfort and indoor air quality. Replacing your window screens is a simple upgrade that restores protection, improves ventilation, and enhances the overall appearance of your windows.\n\nMost torn screens don't need a whole new unit: we can rescreen the existing frame with new mesh, or fix bent and damaged frames. When a frame is beyond repair, we fabricate a custom replacement on-site. With professional window screen repair and replacement, your windows will look like new again.",
    metaTitle: "Window Screen Repair & Replacement Chicago | EcoTouch",
    metaDescription: "Window and door screen repair and replacement in Chicago and the suburbs. Torn screens rescreened, bent frames fixed, pet-resistant options. From $25/screen, same-day service available.",
    heroImage: "/images/hero/ScreenReplacement.webp",
    heroImagePosition: "85% center",
    icon: "/images/services/screen-replacement/icon.svg",
    startingPrice: "$25/screen",
  
    features: [
      "Custom screens fabricated on-site",
      "Standard, pet-resistant & solar screen options",
      "Frame repair and replacement",
      "Retractable screen installation",
      "Same-day service available",
      "All window and door types",
    ],
    beforeAfterImages: [
      { before: "/images/services/screen-replacement/before-1.webp", after: "/images/services/screen-replacement/after-1.webp", label: "Screen Replacement" },
      { before: "/images/services/screen-replacement/before-2.webp", after: "/images/services/screen-replacement/after-2.webp", label: "Screen Replacement" },
    ],
  },
];

export default servicesData;
