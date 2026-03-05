import { Menu } from "@/types/menu";

// Расширим тип данных (временно внутри файла или в типах)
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
    // Указываем, что это мега-меню
    isMega: true, 
    residential: [
      { title: "Window Cleaning", path: "/services/window-cleaning", sub: "Hard Water Stain Removal" },
      { title: "Gutter Cleaning", path: "/services/gutter-cleaning", sub: "Gutter Guards Installation" },
      { title: "Pressure Washing", path: "/services/pressure-washing" },
      { title: "Deck Staining & Maintenance", path: "/services/deck-staining" },
      { title: "Fence Cleaning & Staining", path: "/services/fence-cleaning" },
      { title: "Soft Washing", path: "/services/soft-washing", sub: ["House Soft Washing", "Roof Soft Washing"] },
       { title: "Window & Door Screen Repair", path: "/services/Window-Repair" },
      { title: "Solar Panel Cleaning", path: "/services/solar-panel-cleaning" },
      { title: "Holiday Lighting", path: "/services/holiday-lighting", sub: ["Christmas Light Installation", "Permanent Holiday Lighting"] },
    ],
    commercial: [
      { title: "Commercial Window Cleaning", path: "/services/commercial-window" },
      { title: "Commercial Gutter Cleaning", path: "/services/commercial-gutter" },
      { title: "Commercial Pressure Washing", path: "/services/commercial-pressure" },
      { title: "Building Soft Washing", path: "/services/building-soft-wash" },
      { title: "Storefront & Awning Cleaning", path: "/services/storefront" },
      { title: "Graffiti Removal", path: "/services/graffiti" },
       { title: "Property Maintenance Programs", path: "/services/property-maintenance" },
    ]
  },
{ id: 3, title: "Service Plans", path: "/#pricing", newTab: false },
  //  { id: 4, title: "About", path: "/about", newTab: false },
  { id: 4, title: "Reviews", path: "/#testimonials", newTab: false },
   { id: 5, title: "Locations", path: "/#locations", newTab: false },
  
];

export default menuData;