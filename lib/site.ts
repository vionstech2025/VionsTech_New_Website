export const SITE = {
  name: "Vions Tech",
  legalName: "Vions Tech Pvt Ltd",
  url: "https://vionstech.com",
  email: "connect@vionstech.com",
  phone: "+918676038528",
  phoneDisplay: "+91 86760 38528",
  phoneSchema: "+91-86760-38528",
  youtube: "https://www.youtube.com/channel/UCozFLeIG06Nq9InXP4E-jbg",
  logoPath: "/images/vions-logo-blue.png",
} as const;

export type ProductKey =
  | "smartTouch"
  | "swms"
  | "contactless"
  | "facility"
  | "pel"
  | "oasis";

export type Product = {
  slug: string;
  href: string;
  /** Full product name (mobile menu, breadcrumbs, enquiry form) */
  name: string;
  /** Short name (desktop dropdown, footer, related links) */
  short: string;
  /** One-liner under the name in the desktop dropdown */
  navNote: string;
  /** One-liner on the "Other Vions products" cards */
  relatedNote: string;
  group: "water" | "facility" | "pel" | "oasis";
};

export const PRODUCTS: Record<ProductKey, Product> = {
  smartTouch: {
    slug: "smart-touch-water-dispensing-system",
    href: "/products/smart-touch-water-dispensing-system",
    name: "Smart Touch Water Dispensing System",
    short: "Smart Touch Water Dispensing",
    navNote: "Cold · Normal · Hot on one touch screen",
    relatedNote: "Cold, Normal and Hot on one touch screen",
    group: "water",
  },
  swms: {
    slug: "smart-water-monitoring-display-system",
    href: "/products/smart-water-monitoring-display-system",
    name: "Smart Water Monitoring & Display System",
    short: "Smart Water Monitoring & Display",
    navNote: "Live TDS, litres and bottles saved",
    relatedNote: "Live TDS, litres and bottles saved",
    group: "water",
  },
  contactless: {
    slug: "contactless-water-dispensing",
    href: "/products/contactless-water-dispensing",
    name: "Contactless Water Dispensing System",
    short: "Contactless Water Dispensing",
    navNote: "IR sensor, touch-free dispensing",
    relatedNote: "Touch-free IR dispensing",
    group: "water",
  },
  facility: {
    slug: "smart-facility-monitoring",
    href: "/products/smart-facility-monitoring",
    name: "Smart Facility Monitoring System",
    short: "Smart Facility Monitoring",
    navNote: "Air quality, bins and occupancy",
    relatedNote: "Air quality, bins and occupancy",
    group: "facility",
  },
  pel: {
    slug: "pel-waste-reduction-equipment",
    href: "/products/pel-waste-reduction-equipment",
    name: "PEL Waste Reduction Equipment",
    short: "PEL Waste Reduction Equipment",
    navNote: "BriteBin smart bins, balers and crushers",
    relatedNote: "BriteBin smart bins, balers and crushers",
    group: "pel",
  },
  oasis: {
    slug: "oasis-drinking-water-solutions",
    href: "/products/oasis-drinking-water-solutions",
    name: "OASIS Drinking Fountains & Bottle Fillers",
    short: "OASIS Drinking Fountains",
    navNote: "Drinking fountains and bottle filler combos",
    relatedNote: "Fountains and bottle filler combos from OASIS",
    group: "oasis",
  },
};

export const WATER_PRODUCTS: ProductKey[] = ["smartTouch", "swms", "contactless"];
export const ALL_PRODUCTS: ProductKey[] = [
  "smartTouch",
  "swms",
  "contactless",
  "oasis",
  "facility",
  "pel",
];

/** "Interested in" options for the enquiry form on most pages */
export const ENQUIRY_OPTIONS = [
  "Smart Touch Water Dispensing System",
  "Smart Water Monitoring & Display System",
  "Contactless Water Dispensing System",
  "Smart Facility Monitoring System",
  "PEL waste reduction equipment",
  "OASIS drinking fountains & bottle fillers",
  "Something else",
];

/** "Interested in" options on the PEL page (model-level) */
export const PEL_ENQUIRY_OPTIONS = [
  "Not sure yet – advise me",
  "PEL BriteBin 120L",
  "PEL BriteBin 150L",
  "PEL BriteBin 240L",
  "PEL BriteBin 360L",
  "PEL Cardboard & Plastic Baler 1500A",
  "PEL Bin Compactor PEL 1100",
  "PEL Glass Bottle Crusher BB01",
  "PEL Glass Bottle Crusher BB06",
  "Smart Facility Monitoring System",
  "Something else",
];

export const UNIT_OPTIONS = ["1–5", "6–20", "21–100", "100+"];

export const SITE_TYPE_OPTIONS = [
  "Airport / transit",
  "Corporate office / IT park",
  "Hospital",
  "Education",
  "Mall / public venue",
  "Municipal",
  "Industrial",
  "Other",
];

/** Full URL. Pages end in "/", as they are served (see trailingSlash in next.config.ts). */
export const absoluteUrl = (path: string) => {
  const url = new URL(path, SITE.url);
  if (!url.pathname.endsWith("/") && !/\.[^/]+$/.test(url.pathname)) url.pathname += "/";
  return url.toString();
};
