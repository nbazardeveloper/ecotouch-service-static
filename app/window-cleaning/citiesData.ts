// Pilot batch of dedicated city landing pages for window cleaning —
// modeled on the programmatic local-page approach competitors use (one
// page per city instead of a single shared "service area" list), but kept
// small on purpose: towns close to the Crystal Lake home base, each with
// a genuinely distinct blurb instead of a template with the name swapped.
// Expand this list only once these pages are actually indexed/ranking —
// doorway-page risk if too many near-duplicate city pages go up at once.

export type CityPage = {
  slug: string;
  name: string;
  county: string;
  driveTimeFromHQ: string;
  blurb: string;
  landmark: string;
};

export const citiesData: CityPage[] = [
  {
    slug: "crystal-lake",
    name: "Crystal Lake",
    county: "McHenry County",
    driveTimeFromHQ: "Home base",
    blurb:
      "Crystal Lake is home base for EcoTouch — most of our crew's day starts and ends here. From the lakefront homes near Main Beach to the neighborhoods off Route 14, we know which houses get hard water spotting off the lake and which ones just need a seasonal refresh.",
    landmark: "Crystal Lake & Main Beach",
  },
  {
    slug: "mchenry",
    name: "McHenry",
    county: "McHenry County",
    driveTimeFromHQ: "~15 min from our Crystal Lake base",
    blurb:
      "McHenry's riverside homes along the Fox River see a lot of pollen and boat-traffic dust in the warmer months, and mineral buildup near the dam area. We adjust our approach for river-adjacent properties versus the subdivisions further from the water.",
    landmark: "Fox River & McHenry Dam",
  },
  {
    slug: "algonquin",
    name: "Algonquin",
    county: "McHenry / Kane County",
    driveTimeFromHQ: "~15 min from our Crystal Lake base",
    blurb:
      "Algonquin's mix of older homes near the historic downtown and newer construction along the Fox River bluffs means window sizes and access vary a lot block to block — something our estimators account for when quoting.",
    landmark: "Historic Downtown Algonquin",
  },
  {
    slug: "cary",
    name: "Cary",
    county: "McHenry County",
    driveTimeFromHQ: "~10 min from our Crystal Lake base",
    blurb:
      "Cary is one of our most-serviced towns simply because it's next door — quiet, tree-lined streets close to the Fox River, with a lot of two-story homes where interior second-floor windows are the main reason people call us instead of doing it themselves.",
    landmark: "Fox River Grove border",
  },
  {
    slug: "woodstock",
    name: "Woodstock",
    county: "McHenry County",
    driveTimeFromHQ: "~15 min from our Crystal Lake base",
    blurb:
      "Woodstock's historic square — yes, the Groundhog Day movie square — is surrounded by older homes with original wood-frame windows that need a gentler touch than newer vinyl frames. We're familiar with both.",
    landmark: "Historic Woodstock Square",
  },
  {
    slug: "lake-in-the-hills",
    name: "Lake in the Hills",
    county: "McHenry County",
    driveTimeFromHQ: "~15 min from our Crystal Lake base",
    blurb:
      "Lake in the Hills homes around Woods Creek Lake tend to have larger picture windows facing the water — great views, but they show streaks fast. It's one of the services we get asked about most in this town.",
    landmark: "Woods Creek Lake",
  },
  {
    slug: "huntley",
    name: "Huntley",
    county: "McHenry / Kane County",
    driveTimeFromHQ: "~20 min from our Crystal Lake base",
    blurb:
      "Huntley has grown fast over the last decade — a lot of newer-construction homes in subdivisions near the outlet mall, plus the Sun City retirement community, where clients often ask for exterior-only service.",
    landmark: "Chicago Premium Outlets area",
  },
  {
    slug: "barrington",
    name: "Barrington",
    county: "Cook / Lake County",
    driveTimeFromHQ: "~20 min from our Crystal Lake base",
    blurb:
      "Barrington's larger estate-style properties usually mean more glass per house — bay windows, sunrooms, larger panes — so quotes here tend to be scoped a bit differently than a standard subdivision home.",
    landmark: "Barrington Hills estates",
  },
  {
    slug: "fox-river-grove",
    name: "Fox River Grove",
    county: "McHenry County",
    driveTimeFromHQ: "~10 min from our Crystal Lake base",
    blurb:
      "Fox River Grove is a small Metra commuter town — a lot of older homes close to downtown still have their original wood-frame windows, with newer builds further out past Foxford Hills. Being right on the river means we see more mineral spotting here than in towns set back from the water.",
    landmark: "Fox River Grove Metra station",
  },
  {
    slug: "wonder-lake",
    name: "Wonder Lake",
    county: "McHenry County",
    driveTimeFromHQ: "~10 min from our Crystal Lake base",
    blurb:
      "Wonder Lake's homes ring the private lake itself, so we see more pollen and waterline mineral spotting on ground-floor windows than in towns set back from the water. There's also a lot of single-story ranch homes and lake cottages here, which usually means a faster job than the two-story subdivisions elsewhere in the county.",
    landmark: "Wonder Lake",
  },
  {
    slug: "harvard",
    name: "Harvard",
    county: "McHenry County",
    driveTimeFromHQ: "~25 min from our Crystal Lake base",
    blurb:
      "Harvard sits at the northern edge of McHenry County, with older homes ringing the downtown square — home to Harmilda, the town's fiberglass dairy cow — and newer farmhouses on larger lots further out. Rural properties here tend to collect more dust and pollen between visits than in-town homes on smaller lots.",
    landmark: "Harvard Milk Days Square",
  },
  {
    slug: "island-lake",
    name: "Island Lake",
    county: "McHenry / Lake County",
    driveTimeFromHQ: "~20 min from our Crystal Lake base",
    blurb:
      "Island Lake is built around a chain of connected lakes and canals off the Fox River, so most homes here have waterfront or canal-front exposure. That means more humidity and algae buildup on screens and lower panes than we typically see in towns set back from the water.",
    landmark: "Fox River & Island Lake canals",
  },
  {
    slug: "lakewood",
    name: "Lakewood",
    county: "McHenry County",
    driveTimeFromHQ: "~10 min from our Crystal Lake base",
    blurb:
      "Lakewood borders Crystal Lake's west shore, and a lot of it is larger custom homes on wooded lots and in golf-course neighborhoods like Turnberry. Those homes tend to have tall great-room windows, transoms and walls of glass facing the lake or the fairway, so most Lakewood jobs are about safe access to high glass rather than a quick ground-floor wash.",
    landmark: "Crystal Lake west shore & Turnberry",
  },
  {
    slug: "johnsburg",
    name: "Johnsburg",
    county: "McHenry County",
    driveTimeFromHQ: "~20 min from our Crystal Lake base",
    blurb:
      "Johnsburg sits where the Fox River opens into the Chain O'Lakes, with a lot of homes along Pistakee Lake and the river channels. Waterfront houses here get a steady film of lake spray, pollen and insect spots on the water-facing glass all summer, so many Johnsburg clients book a spring clean and a second one in the fall after boating season ends.",
    landmark: "Pistakee Lake & the Chain O'Lakes",
  },
  {
    slug: "richmond",
    name: "Richmond",
    county: "McHenry County",
    driveTimeFromHQ: "~30 min from our Crystal Lake base",
    blurb:
      "Richmond is up at the Wisconsin state line, with Nippersink Creek running through town and a small historic downtown along Main Street. Older homes near downtown often still have original wood windows and storm units that need careful handling, while newer houses on bigger lots around town pick up more field dust and pollen on the glass between cleanings.",
    landmark: "Nippersink Creek & historic Main Street",
  },
  {
    slug: "spring-grove",
    name: "Spring Grove",
    county: "McHenry County",
    driveTimeFromHQ: "~30 min from our Crystal Lake base",
    blurb:
      "Spring Grove is a village in the northern part of McHenry County, home to Chain O'Lakes State Park and surrounded by open fields and wooded land. Homes here range from established houses near the village to newer ones on larger lots, so the glass picks up field dust, pollen and tree debris between cleanings, and bigger houses often mean more windows to reach than a typical in-town home.",
    landmark: "Chain O'Lakes State Park",
  },
  {
    slug: "marengo",
    name: "Marengo",
    county: "McHenry County",
    driveTimeFromHQ: "~25 min from our Crystal Lake base",
    blurb:
      "Marengo is a small city in the western part of McHenry County, surrounded by farmland and home to a historic downtown with older brick buildings and long-established homes nearby. Houses in town often have older windows that need careful handling, while homes on the edges pick up more field dust and pollen on the glass between cleanings.",
    landmark: "Historic Downtown Marengo",
  },
  {
    slug: "prairie-grove",
    name: "Prairie Grove",
    county: "McHenry County",
    driveTimeFromHQ: "~10 min from our Crystal Lake base",
    blurb:
      "Prairie Grove is a small village just east of Crystal Lake, with a quiet, spread-out feel: houses sit on larger lots with open space and mature trees around them. That means more pollen, field dust and tree debris on the glass between cleanings, and bigger homes often have more windows and taller panes to reach than a typical in-town house.",
    landmark: "Prairie Grove village & Route 176",
  },
  {
    slug: "bull-valley",
    name: "Bull Valley",
    county: "McHenry County",
    driveTimeFromHQ: "~15 min from our Crystal Lake base",
    blurb:
      "Bull Valley is a small, rural village in McHenry County between Crystal Lake and Woodstock, known for large lots, wooded property and open land. Homes here are often set back from the road and surrounded by trees and fields, so the glass collects pollen, field dust and tree debris, and larger houses can mean more windows and taller panes to reach.",
    landmark: "Bull Valley village & Bull Valley Road",
  },
];

export default citiesData;
