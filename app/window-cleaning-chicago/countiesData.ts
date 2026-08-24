// Service-area data for the window cleaning landing page, grouped by
// county so we can show Cook / Will / McHenry prominently (primary
// coverage area) and DuPage / Lake as a secondary, smaller list further
// down the page.
//
// NOTE: town-to-county boundaries below are compiled from general
// knowledge of the Chicago metro, not pulled from an official county
// GIS source — a few edge towns straddle two counties in real life
// (e.g. Barrington, Naperville, Buffalo Grove). Sanity-check the exact
// list against your actual service radius before launch, and trim any
// town you can't realistically reach.

export type CountyGroup = {
  county: string;
  primary: boolean;
  cities: string[];
};

export const countiesData: CountyGroup[] = [
  {
    county: "Cook County",
    primary: true,
    cities: [
      "Chicago",
      "Evanston",
      "Skokie",
      "Wilmette",
      "Winnetka",
      "Glenview",
      "Northbrook",
      "Glencoe",
      "Kenilworth",
      "Park Ridge",
      "Des Plaines",
      "Elk Grove Village",
      "Arlington Heights",
      "Palatine",
      "Schaumburg",
      "Mount Prospect",
      "Rolling Meadows",
      "Hoffman Estates",
      "Streamwood",
      "Hanover Park",
      "South Barrington",
      "Oak Park",
      "Orland Park",
      "Tinley Park",
    ],
  },
  {
    county: "McHenry County",
    primary: true,
    cities: [
      "Crystal Lake",
      "Algonquin",
      "Cary",
      "McHenry",
      "Woodstock",
      "Huntley",
      "Lake in the Hills",
      "Fox River Grove",
      "Marengo",
      "Harvard",
      "Johnsburg",
      "Spring Grove",
      "Richmond",
      "Wonder Lake",
      "Prairie Grove",
    ],
  },
  {
    county: "Will County",
    primary: true,
    cities: [
      "Joliet",
      "Bolingbrook",
      "Plainfield",
      "New Lenox",
      "Romeoville",
      "Shorewood",
      "Crest Hill",
      "Lockport",
      "Homer Glen",
      "Frankfort",
      "Mokena",
      "Channahon",
    ],
  },
  {
    county: "DuPage County",
    primary: false,
    cities: [
      "Naperville",
      "Wheaton",
      "Downers Grove",
      "Elmhurst",
      "Lombard",
      "Glen Ellyn",
      "Villa Park",
      "Addison",
      "Oak Brook",
      "Bloomingdale",
      "Carol Stream",
      "Woodridge",
      "Westmont",
      "Hinsdale",
    ],
  },
  {
    county: "Lake County",
    primary: false,
    cities: [
      "Waukegan",
      "Highland Park",
      "Lake Forest",
      "Libertyville",
      "Vernon Hills",
      "Gurnee",
      "Buffalo Grove",
      "Deerfield",
      "Mundelein",
      "Grayslake",
      "Round Lake",
      "Antioch",
      "Lake Zurich",
      "Lincolnshire",
      "Lake Bluff",
    ],
  },
];

// Flat, deduplicated city list — county grouping (primary/secondary,
// headers per county) was dropped from the UI on purpose: showing "Cook
// County / McHenry County / Will County" headers on a landing page read as
// unusual/spammy, plain city names read as a normal service-area list (this
// matches how the rest of the site already presents service area — see
// lib/locations.ts + components/Services/ServiceArea.tsx). Order is
// preserved from countiesData above (Set keeps first-seen order), so
// higher-priority towns still surface first when a list is truncated.
export const allCities: string[] = Array.from(
  new Set(countiesData.flatMap((c) => c.cities))
);

export const totalCityCount = allCities.length;
