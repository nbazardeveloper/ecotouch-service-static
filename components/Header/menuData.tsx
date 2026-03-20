// Main nav items (text links)
// Icon items (isIcon: true) render as icon+label buttons on the right side of the nav strip
const menuData: any[] = [
  {
    id: 1,
    title: "Home",
    path: "/",
    newTab: false,
  },
  {
    id: 2,
    title: "Services",
    newTab: false,
    isMega: true,
    services: [
      {
        title: "Window Cleaning",
  path: "/services/window-cleaning",
  sub: [
    { title: "Basic Window Cleaning",              path: "/services/window-cleaning/basic" },
    { title: "Detailing Window Cleaning",          path: "/services/window-cleaning/detailing" },
    { title: "Storm Window Cleaning",              path: "/services/window-cleaning/storm" },
    { title: "Screen Cleaning",                    path: "/services/window-cleaning/screen" },
    { title: "Post Construction Window Cleaning",  path: "/services/window-cleaning/post-construction" },
    { title: "Skylight Cleaning",                  path: "/services/window-cleaning/skylight" },
    { title: "Window Well Cleaning",               path: "/services/window-cleaning/window-well" },
    { title: "Mirrors",                            path: "/services/window-cleaning/mirrors" },
    { title: "Chandeliers",                        path: "/services/window-cleaning/chandeliers" },
    { title: "Exterior Lighting Fixtures",         path: "/services/window-cleaning/exterior-lighting" },
    { title: "Tint Removal",                       path: "/services/window-cleaning/tint-removal" },
    { title: "Scratch Removal",                    path: "/services/window-cleaning/scratch-removal" },
    { title: "Hard Water Stain Removal",           path: "/services/window-cleaning/hard-water-stain" },
  ],
      },
      {
        title: "Gutter Services",
        path: "/services/gutter-services",
        sub: [
          { title: "Seasonal Roof Cleaning",          path: "/services/gutter-services/seasonal-roof-cleaning" },
          { title: "Gutter Cleaning",                 path: "/services/gutter-services/gutter-cleaning" },
          { title: "Gutter Drain Cleaning",           path: "/services/gutter-services/gutter-drain-cleaning" },
          { title: "Gutter Repair",                   path: "/services/gutter-services/gutter-repair" },
          { title: "Gutter & Downspout Installation", path: "/services/gutter-services/downspout-installation" },
          { title: "Gutter Guards Installation",      path: "/services/gutter-services/gutter-guards" },
          { title: "Bird Nest Removal",               path: "/services/gutter-services/bird-nest-removal" },
          { title: "Bird Spikes Installation",        path: "/services/gutter-services/bird-spikes" },
        ],
      },
      {
        title: "Pressure & Soft Washing",
        path: "/services/pressure-soft-washing",
        sub: [
          { title: "House Soft Washing",          path: "/services/pressure-soft-washing/house-soft-washing" },
          { title: "Roof Soft Washing",           path: "/services/pressure-soft-washing/roof-soft-washing" },
          { title: "Driveway & Sidewalk Washing", path: "/services/pressure-soft-washing/driveway-sidewalk" },
          { title: "Deck & Fence Washing",        path: "/services/pressure-soft-washing/deck-fence-washing" },
        ],
      },
      {
        title: "Deck & Fence Maintenance",
        path: "/services/deck-fence-maintenance",
        sub: [
          { title: "Repair & Restoration",                        path: "/services/deck-fence-maintenance/repair-restoration" },
          { title: "Painting & Staining",                         path: "/services/deck-fence-maintenance/painting-staining" },
          { title: "Sealing & Waterproofing",                     path: "/services/deck-fence-maintenance/sealing-waterproofing" },
          { title: "Stone & Paver Polymeric Sanding & Sealing",   path: "/services/deck-fence-maintenance/paver-sealing" },
        ],
      },
      {
        title: "Graffiti Removal",
        path: "/services/graffiti-removal",
        sub: [
          { title: "Graffiti Removal",                  path: "/services/graffiti-removal/removal" },
          { title: "Surface Restoration",               path: "/services/graffiti-removal/surface-restoration" },
          { title: "Anti-Graffiti Protective Coating",  path: "/services/graffiti-removal/protective-coating" },
        ],
      },
      {
        title: "Solar Panel Cleaning",
        path: "/services/solar-panel-cleaning",
      },
      {
        title: "Window & Door Screen Replacement",
        path: "/services/screen-replacement",
      },
      {
        title: "Holiday & Permanent Lighting",
        path: "/services/holiday-lighting",
       
      },
    ],
  },
  {
    id: 3,
    title: "Coupons",
    path: "/coupons",
    newTab: false,
  },
  {
    id: 4,
    title: "Loyalty Program",
    path: "/#pricing",
    newTab: false,
  },
  // --- Icon items (right side of nav strip) ---
  {
    id: 5,
    title: "Reviews",
    path: "/#testimonials",
    newTab: false,
    isIcon: true,
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/>
      </svg>
    ),
  },
  {
    id: 6,
    title: "Locations",
    path: "/#locations",
    newTab: false,
    isIcon: true,
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
      </svg>
    ),
  },
  {
    id: 7,
    title: "Contact Us",
    path: "/contact",
    newTab: false,
    isIcon: true,
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
        <path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/>
      </svg>
    ),
  },
];

export default menuData;