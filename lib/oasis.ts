/*
  OASIS drinking water products that Vions Tech supplies as authorised distributor.
  Every figure below is copied from the OASIS technical sheets in /public/downloads/oasis.
  To add a model: add its photo to /public/images/oasis, its tech sheet to
  /public/downloads/oasis, then add an entry to OASIS_PRODUCTS.
*/
import type { StaticImageData } from "next/image";
import m8cry from "@/public/images/oasis/m8cry.jpg";
import m8crsbfy from "@/public/images/oasis/m8crsbfy.jpg";
import m8wrsbfy from "@/public/images/oasis/m8wrsbfy.jpg";
import mmrslsbf from "@/public/images/oasis/mmrslsbf.jpg";
import p8sbfsly from "@/public/images/oasis/p8sbfsly.jpg";
import p8sbfy from "@/public/images/oasis/p8sbfy.jpg";

export const OASIS_HREF = "/products/oasis-drinking-water-solutions";

export type OasisCategory = "fountain" | "combo";

export const OASIS_CATEGORIES: Record<OasisCategory, { title: string; short: string; intro: string }> = {
  fountain: {
    title: "Drinking fountains",
    short: "Drinking fountain",
    intro: "Wall-mounted fountains that deliver chilled drinking water at two heights, for adults and children or wheelchair users.",
  },
  combo: {
    title: "Drinking fountain + bottle filler combos",
    short: "Fountain + bottle filler",
    intro: "Hydration stations that pair a drinking fountain with a bottle filler, so people can drink on the spot or refill a reusable bottle.",
  },
};

/** One row of the spec table. One value is shared by every model; otherwise one value per model, in order. */
export type SpecRow = [label: string, values: string[]];

export type OasisProduct = {
  slug: string;
  category: OasisCategory;
  series: string;
  /** Model names shown as the title, e.g. ["M8WRSBFY", "MWRSBF"] */
  models: { code: string; partNo?: string; note: string }[];
  type: string;
  /** One line under the name on cards */
  cardNote: string;
  description: string[];
  features: string[];
  image: StaticImageData;
  imageAlt: string;
  techSheet: string;
  /** Short facts shown as tiles at the top of the product page and on cards */
  keyFacts: { dimensions: string; cooling: string; activation: string; weight: string };
  specs: SpecRow[];
};

const SHARED = {
  filtration: "Green Filter (optional), built-in 100 micron strainer",
  drainage: "Built-in drain, removable drip tray",
  chassis: "Heavy duty galvanised steel",
  power: "220–240 V, 50/60 Hz",
  cooling: "60 LPH rated capacity & base rate (10°C at 21°C ambient)",
  energy: "Refrigeration runs only when in use, or if the water warms during a long standby",
  origin: "Mexico",
  warranty: "1 year",
  certsWras: "ANSI/NSF 61, CABO/ANSI A117.1, ADA, CE (LVD, EMC, RoHS), WRAS",
  suitable: "Suitable for public buildings, gymnasiums, sports complexes, hospitals, schools and offices.",
  freshield:
    "Key moulded components contain Freshield, a silver-based antimicrobial compound that reduces the growth of micro-organisms and mildew and protects the surfaces from discolouration, odours and degradation.",
};

export const OASIS_PRODUCTS: OasisProduct[] = [
  {
    slug: "radii-m8cry-split-level-drinking-fountain",
    category: "fountain",
    series: "OASIS Radii™",
    models: [{ code: "M8CRY", note: "Manual, split-level" }],
    type: "Split-level drinking fountain",
    cardNote: "Chilled water at two heights, touch-button activation",
    description: [
      "M8CRY is the modular split-level drinking fountain in the OASIS Radii™ series. It delivers 60 litres an hour of 10°C water at 21°C ambient, and is activated by antimicrobial touch-buttons.",
      "It complies with ANSI A117.1 and ADA, the relevant CE directives (LVD, EMC, RoHS) and ANSI/NSF 61. " +
        SHARED.suitable,
    ],
    features: [
      "Two bowls at adult and accessible heights",
      "Antimicrobial copper touch points",
      "Optional Ultra Blu V disinfection",
      "Built-in drain, removable drip tray",
    ],
    image: m8cry,
    imageAlt: "OASIS Radii M8CRY split-level drinking fountain in brushed stainless steel",
    techSheet: "/downloads/oasis/m8cry-tech-sheet.pdf",
    keyFacts: {
      dimensions: "1035 × 1003 × 483 mm",
      cooling: "60 LPH at 10°C",
      activation: "Touch-button",
      weight: "61 kg",
    },
    specs: [
      ["Activation", ["Mechanical (touch-button)"]],
      ["Filtration", [SHARED.filtration]],
      ["Disinfection", ["Ultra Blu V (optional)"]],
      ["Auto-off water flow", ["No"]],
      ["Drainage", [SHARED.drainage]],
      ["Exterior", ["Antimicrobial ABS plastic, antimicrobial copper touch points, brushed stainless steel"]],
      ["Chassis", [SHARED.chassis]],
      ["Dimensions", ["1035 (H) × 1003 (W) × 483 (D) mm, 287 mm recessed"]],
      ["Net weight", ["61 kg"]],
      ["Power supply", [SHARED.power]],
      ["Cooling performance", [SHARED.cooling]],
      ["Full load amps", ["2.2 A"]],
      ["Rated watts", ["340 W"]],
      ["Energy system", [SHARED.energy]],
      ["Country of origin", [SHARED.origin]],
      ["Certifications", ["ANSI/NSF 61, CABO/ANSI A117.1, ADA, CE (LVD, EMC, RoHS)"]],
      ["Warranty", [SHARED.warranty]],
    ],
  },
  {
    slug: "radii-m8crsbfy-split-level-combo",
    category: "combo",
    series: "OASIS Radii™",
    models: [{ code: "M8CRSBFY", partNo: "507444E", note: "Manual, refrigerated, split-level" }],
    type: "Split-level hydration station combo",
    cardNote: "Two fountains and a bottle filler, refrigerated",
    description: [
      "A surface-mount hydration station with two drinking fountains at different heights and a bottle filler. The bottle filler works with a touch-button and the fountains with push-buttons.",
      SHARED.freshield + " The cooling system uses R-134a or R-290a refrigerant.",
      SHARED.suitable,
    ],
    features: [
      "Bottle filler with a 330 mm alcove for sports bottles",
      "Split-level fountains for adults and accessible use",
      "Chilled water: 60 LPH at 10°C",
      "Freshield antimicrobial components",
    ],
    image: m8crsbfy,
    imageAlt: "OASIS Radii M8CRSBFY split-level drinking fountain with bottle filler",
    techSheet: "/downloads/oasis/m8crsbfy-tech-sheet.pdf",
    keyFacts: {
      dimensions: "1035 × 1003 × 483 mm",
      cooling: "60 LPH at 10°C",
      activation: "Touch & push-button",
      weight: "82 kg",
    },
    specs: [
      ["Activation", ["Bottle filler: manual (touch-button). Drinking fountain: manual (push-button)"]],
      ["Filtration", [SHARED.filtration]],
      ["Auto-off water flow", ["No"]],
      ["Drainage", [SHARED.drainage]],
      ["Exterior", ["Antimicrobial ABS plastic, brushed stainless steel"]],
      ["Chassis", [SHARED.chassis]],
      ["Dimensions", ["1035 (H) × 1003 (W) × 483 (D) mm, 287 mm recessed"]],
      ["Alcove height", ["330 mm"]],
      ["Net weight", ["82 kg"]],
      ["Power supply", [SHARED.power]],
      ["Cooling performance", [SHARED.cooling]],
      ["Full load amps", ["2.2 A"]],
      ["Rated watts", ["340 W"]],
      ["Energy system", [SHARED.energy]],
      ["Country of origin", [SHARED.origin]],
      ["Certifications", [SHARED.certsWras]],
      ["Warranty", [SHARED.warranty]],
    ],
  },
  {
    slug: "radii-m8wrsbfy-mwrsbf-combo",
    category: "combo",
    series: "OASIS Radii™",
    models: [
      { code: "M8WRSBFY", partNo: "507449E", note: "Refrigerated" },
      { code: "MWRSBF", partNo: "507446", note: "Non-refrigerated" },
    ],
    type: "Hydration station combo",
    cardNote: "Sensor bottle filler over a fountain, slim 502 mm panel",
    description: [
      "A surface-mount hydration station with a bottle filler above a single drinking fountain, on a slim 502 mm wide panel. The bottle filler is contactless, with an infrared sensor and automatic shut-off, and the fountain works with a push-button.",
      "Choose M8WRSBFY for chilled water or MWRSBF where no cooling is needed. " + SHARED.freshield,
      SHARED.suitable,
    ],
    features: [
      "Contactless bottle filler with infrared sensor",
      "Automatic shut-off on the bottle filler",
      "Refrigerated or non-refrigerated versions",
      "Fits a narrow 502 mm wall space",
    ],
    image: m8wrsbfy,
    imageAlt: "OASIS Radii M8WRSBFY drinking fountain with bottle filler on a stainless steel panel",
    techSheet: "/downloads/oasis/m8wrsbfy-mwrsbf-tech-sheet.pdf",
    keyFacts: {
      dimensions: "1143 × 502 × 483 mm",
      cooling: "60 LPH at 10°C (M8WRSBFY)",
      activation: "IR sensor & push-button",
      weight: "73 kg (M8WRSBFY)",
    },
    specs: [
      ["Activation", ["Bottle filler: contactless (infrared sensor). Drinking fountain: manual (push-button)"]],
      ["Sensor coverage", ["Up to 5 cm (approx.)"]],
      ["Filtration", [SHARED.filtration]],
      ["Auto-off water flow", ["Bottle filler: yes. Drinking fountain: no"]],
      ["Drainage", [SHARED.drainage]],
      ["Exterior", ["Antimicrobial ABS plastic, brushed stainless steel"]],
      ["Chassis", [SHARED.chassis]],
      ["Dimensions", ["1143 (H) × 502 (W) × 483 (D) mm, 287 mm recessed"]],
      ["Alcove height", ["330 mm"]],
      ["Net weight", ["73 kg", "Not stated"]],
      ["Power supply", [SHARED.power, "–"]],
      ["Cooling performance", [SHARED.cooling, "Non-refrigerated"]],
      ["Full load amps", ["2.2 A", "–"]],
      ["Rated watts", ["340 W", "–"]],
      ["Energy system", [SHARED.energy, "–"]],
      ["Country of origin", [SHARED.origin]],
      ["Certifications", [SHARED.certsWras]],
      ["Warranty", [SHARED.warranty]],
    ],
  },
  {
    slug: "radii-mmrslsbf-split-level-combo",
    category: "combo",
    series: "OASIS Radii™",
    models: [{ code: "MMRSLSBF", partNo: "507440", note: "Manual, non-refrigerated, split-level" }],
    type: "Split-level hydration station combo",
    cardNote: "Two fountains and a bottle filler, no power needed",
    description: [
      "A surface-mount hydration station with two drinking fountains at different heights and a bottle filler, for places where water does not need to be chilled. The bottle filler works with a touch-button and the fountains with push-buttons.",
      SHARED.freshield,
      SHARED.suitable,
    ],
    features: [
      "Non-refrigerated: no electrical connection",
      "Shallow 89 mm recess, 32 kg",
      "Bottle filler with a 330 mm alcove",
      "Split-level fountains for adults and accessible use",
    ],
    image: mmrslsbf,
    imageAlt: "OASIS Radii MMRSLSBF split-level drinking fountains with bottle filler",
    techSheet: "/downloads/oasis/mmrslsbf-tech-sheet.pdf",
    keyFacts: {
      dimensions: "591 × 1003 × 470 mm",
      cooling: "Non-refrigerated",
      activation: "Touch & push-button",
      weight: "32 kg",
    },
    specs: [
      ["Activation", ["Bottle filler: manual (touch-button). Drinking fountain: manual (push-button)"]],
      ["Filtration", [SHARED.filtration]],
      ["Auto-off water flow", ["No"]],
      ["Drainage", [SHARED.drainage]],
      ["Exterior", ["Antimicrobial ABS plastic, brushed stainless steel"]],
      ["Chassis", [SHARED.chassis]],
      ["Dimensions", ["591 (H) × 1003 (W) × 470 (D) mm, 89 mm recessed"]],
      ["Alcove height", ["330 mm"]],
      ["Net weight", ["32 kg"]],
      ["Power supply", ["–"]],
      ["Cooling performance", ["Non-refrigerated"]],
      ["Country of origin", [SHARED.origin]],
      ["Certifications", [SHARED.certsWras]],
      ["Warranty", [SHARED.warranty]],
    ],
  },
  {
    slug: "versafiller-p8sbfsly-psbfsl-split-level-combo",
    category: "combo",
    series: "OASIS VersaFiller®",
    models: [
      { code: "P8SBFSLY", partNo: "504218E + 507012", note: "Refrigerated, split-level" },
      { code: "PSBFSL", partNo: "507322", note: "Non-refrigerated, split-level" },
    ],
    type: "Split-level hydration station combo",
    cardNote: "Bi-level VersaCooler with bottle filler",
    description: [
      "A surface-mount hydration station that pairs a split-level VersaCooler fountain with a VersaFiller bottle filler. The bottle filler works with a touch-button, and the fountain with any of four push-pads.",
      "Choose P8SBFSLY for chilled water or PSBFSL where no cooling is needed. " +
        SHARED.freshield.replace("Key moulded", "Key VersaFiller moulded"),
      SHARED.suitable,
    ],
    features: [
      "Fountain works from any of four push-pads",
      "Two bowl heights for adults and accessible use",
      "Refrigerated or non-refrigerated versions",
      "Freshield antimicrobial components",
    ],
    image: p8sbfsly,
    imageAlt: "OASIS VersaFiller P8SBFSLY split-level water cooler with bottle filler",
    techSheet: "/downloads/oasis/p8sbfsly-psbfsl-tech-sheet.pdf",
    keyFacts: {
      dimensions: "960 × 895 × 473 mm",
      cooling: "60 LPH at 10°C (P8SBFSLY)",
      activation: "Touch-button & push-pads",
      weight: "43 kg / 27 kg",
    },
    specs: [
      ["Activation", ["Bottle filler: manual (touch-button). Drinking fountain: manual (four push-pads)"]],
      ["Filtration", [SHARED.filtration]],
      ["Auto-off water flow", ["No"]],
      ["Drainage", [SHARED.drainage]],
      ["Exterior", ["Antimicrobial ABS plastic, brushed stainless steel"]],
      ["Chassis", [SHARED.chassis]],
      ["Dimensions", ["960 (H) × 895 (W) × 473 (D) mm"]],
      ["Alcove height", ["330 mm"]],
      ["Net weight", ["43 kg", "27 kg"]],
      ["Power supply", [SHARED.power, "–"]],
      ["Cooling performance", [SHARED.cooling, "Non-refrigerated"]],
      ["Full load amps", ["2.2 A", "–"]],
      ["Rated watts", ["450 W", "–"]],
      ["Energy system", [SHARED.energy, "–"]],
      ["Country of origin", [SHARED.origin]],
      ["Certifications", [SHARED.certsWras]],
      ["Warranty", [SHARED.warranty]],
    ],
  },
  {
    slug: "versafiller-p8sbfy-psbf-combo",
    category: "combo",
    series: "OASIS VersaFiller®",
    models: [
      { code: "P8SBFY", partNo: "501965E + 507012", note: "Refrigerated" },
      { code: "PSBF", partNo: "507305", note: "Non-refrigerated" },
    ],
    type: "Hydration station combo",
    cardNote: "VersaCooler with bottle filler, 413 mm wide",
    description: [
      "A compact surface-mount hydration station: a VersaCooler fountain with a VersaFiller bottle filler above it, only 413 mm wide. The bottle filler works with a touch-button, and the fountain with any of four push-pads.",
      "Choose P8SBFY for chilled water or PSBF where no cooling is needed. " +
        SHARED.freshield.replace("Key moulded", "Key VersaFiller moulded"),
      SHARED.suitable,
    ],
    features: [
      "Compact: 413 mm wide",
      "Fountain works from any of four push-pads",
      "Refrigerated or non-refrigerated versions",
      "Freshield antimicrobial components",
    ],
    image: p8sbfy,
    imageAlt: "OASIS VersaFiller P8SBFY water cooler with bottle filler",
    techSheet: "/downloads/oasis/p8sbfy-psbf-tech-sheet.pdf",
    keyFacts: {
      dimensions: "960 × 413 × 473 mm",
      cooling: "60 LPH at 10°C (P8SBFY)",
      activation: "Touch-button & push-pads",
      weight: "31 kg / 16 kg",
    },
    specs: [
      ["Activation", ["Bottle filler: manual (touch-button). Drinking fountain: manual (four push-pads)"]],
      ["Filtration", [SHARED.filtration]],
      ["Auto-off water flow", ["No"]],
      ["Drainage", [SHARED.drainage]],
      ["Exterior", ["Antimicrobial ABS plastic, brushed stainless steel"]],
      ["Chassis", [SHARED.chassis]],
      ["Dimensions", ["960 (H) × 413 (W) × 473 (D) mm"]],
      ["Alcove height", ["330 mm"]],
      ["Net weight", ["31 kg", "16 kg"]],
      ["Power supply", [SHARED.power, "–"]],
      ["Cooling performance", [SHARED.cooling, "Non-refrigerated"]],
      ["Full load amps", ["2.2 A", "–"]],
      ["Rated watts", ["450 W", "–"]],
      ["Energy system", [SHARED.energy, "–"]],
      ["Country of origin", [SHARED.origin]],
      ["Certifications", [SHARED.certsWras]],
      ["Warranty", [SHARED.warranty]],
    ],
  },
];

export const oasisHref = (p: OasisProduct) => `${OASIS_HREF}/${p.slug}`;
export const oasisName = (p: OasisProduct) => p.models.map((m) => m.code).join(" / ");
export const getOasisProduct = (slug: string) => OASIS_PRODUCTS.find((p) => p.slug === slug);

/** "Interested in" options for the enquiry form on the OASIS pages */
export const OASIS_ENQUIRY_OPTIONS = [
  "Not sure yet – advise me",
  ...OASIS_PRODUCTS.map((p) => `OASIS ${oasisName(p)}`),
  "Smart Water Monitoring & Display add-on",
  "Something else",
];

/** Card content for the range page (from the approved page design) */
export type OasisCardInfo = {
  tagline: string;
  blurb: string;
  water: { label: string; tone: "brand" | "leaf" };
  bullets: string[];
  specs: [string, string][];
};

const CERTS = "ANSI/NSF 61, CABO/ANSI A117.1, ADA, CE (LVD, EMC, RoHS)";
const FILTER = "Green Filter (optional), built-in 100 micron strainer";
const ORIGIN = "Mexico · 1 year";

export const OASIS_CARDS: Record<string, OasisCardInfo> = {
  "radii-m8cry-split-level-drinking-fountain": {
    tagline: "Split-level drinking fountain",
    blurb: "Chilled water at two heights, touch-button activation.",
    water: { label: "Chilled water", tone: "brand" },
    bullets: ["Two bowls at adult and accessible heights", "60 LPH at 10°C", "Antimicrobial copper touch points", "Optional Ultra Blu V disinfection"],
    specs: [
      ["Model code", "M8CRY"],
      ["Size (H × W × D)", "1035 × 1003 × 483 mm, 287 mm recessed"],
      ["Activation", "Touch-button"],
      ["Cooling", "60 LPH at 10°C (21°C ambient)"],
      ["Power", "220–240 V, 50/60 Hz · 2.2 A · 340 W"],
      ["Filtration", FILTER],
      ["Exterior", "Antimicrobial ABS, copper touch points, brushed stainless steel"],
      ["Net weight", "61 kg"],
      ["Certifications", CERTS],
      ["Origin · warranty", ORIGIN],
    ],
  },
  "radii-m8crsbfy-split-level-combo": {
    tagline: "Split-level fountain + bottle filler",
    blurb: "Two fountains and a bottle filler on one panel, refrigerated.",
    water: { label: "Chilled water", tone: "brand" },
    bullets: ["Bottle filler with a 330 mm alcove", "Split-level fountains for adults and accessible use", "60 LPH at 10°C", "Freshield antimicrobial components"],
    specs: [
      ["Model code", "M8CRSBFY 507444E"],
      ["Size (H × W × D)", "1035 × 1003 × 483 mm, 287 mm recessed"],
      ["Activation", "Bottle filler: touch-button · Fountains: push-button"],
      ["Cooling", "60 LPH at 10°C (21°C ambient)"],
      ["Power", "220–240 V, 50/60 Hz · 2.2 A · 340 W"],
      ["Filtration", FILTER],
      ["Alcove height", "330 mm"],
      ["Net weight", "82 kg"],
      ["Certifications", CERTS + ", WRAS"],
      ["Origin · warranty", ORIGIN],
    ],
  },
  "radii-m8wrsbfy-mwrsbf-combo": {
    tagline: "Fountain + touch-free bottle filler",
    blurb: "Infrared bottle filler over a fountain, on a slim 502 mm panel.",
    water: { label: "Chilled or non-chilled", tone: "brand" },
    bullets: ["Contactless IR bottle filler with auto shut-off", "Fits a 502 mm wall space", "M8WRSBFY chilled · MWRSBF non-chilled", "Freshield antimicrobial components"],
    specs: [
      ["Model code", "M8WRSBFY 507449E (chilled) · MWRSBF 507446 (non-chilled)"],
      ["Size (H × W × D)", "1143 × 502 × 483 mm, 287 mm recessed"],
      ["Activation", "Bottle filler: infrared sensor, about 5 cm · Fountain: push-button"],
      ["Auto-off", "Bottle filler: yes · Fountain: no"],
      ["Cooling", "60 LPH at 10°C (M8WRSBFY) · non-refrigerated (MWRSBF)"],
      ["Power", "220–240 V, 50/60 Hz · 2.2 A · 340 W (M8WRSBFY)"],
      ["Alcove height", "330 mm"],
      ["Net weight", "73 kg (M8WRSBFY)"],
      ["Certifications", CERTS + ", WRAS"],
      ["Origin · warranty", ORIGIN],
    ],
  },
  "radii-mmrslsbf-split-level-combo": {
    tagline: "Split-level fountain + bottle filler",
    blurb: "Two fountains and a bottle filler where no power point is available.",
    water: { label: "No power needed", tone: "leaf" },
    bullets: ["Non-refrigerated: no electrical connection", "Shallow 89 mm recess, 32 kg", "Bottle filler with a 330 mm alcove", "Split-level fountains for adults and accessible use"],
    specs: [
      ["Model code", "MMRSLSBF 507440"],
      ["Size (H × W × D)", "591 × 1003 × 470 mm, 89 mm recessed"],
      ["Activation", "Bottle filler: touch-button · Fountains: push-button"],
      ["Cooling", "Non-refrigerated"],
      ["Power", "None required"],
      ["Filtration", FILTER],
      ["Alcove height", "330 mm"],
      ["Net weight", "32 kg"],
      ["Certifications", CERTS + ", WRAS"],
      ["Origin · warranty", ORIGIN],
    ],
  },
  "versafiller-p8sbfsly-psbfsl-split-level-combo": {
    tagline: "Bi-level cooler + bottle filler",
    blurb: "Split-level VersaCooler fountain with a VersaFiller bottle filler.",
    water: { label: "Chilled or non-chilled", tone: "brand" },
    bullets: ["Fountain works from any of four push-pads", "Two bowl heights for adults and accessible use", "P8SBFSLY chilled · PSBFSL non-chilled", "Freshield antimicrobial components"],
    specs: [
      ["Model code", "P8SBFSLY 504218E + 507012 (chilled) · PSBFSL 507322 (non-chilled)"],
      ["Size (H × W × D)", "960 × 895 × 473 mm"],
      ["Activation", "Bottle filler: touch-button · Fountain: four push-pads"],
      ["Cooling", "60 LPH at 10°C (P8SBFSLY) · non-refrigerated (PSBFSL)"],
      ["Power", "220–240 V, 50/60 Hz · 2.2 A · 450 W (P8SBFSLY)"],
      ["Alcove height", "330 mm"],
      ["Net weight", "43 kg (P8SBFSLY) · 27 kg (PSBFSL)"],
      ["Certifications", CERTS + ", WRAS"],
      ["Origin · warranty", ORIGIN],
    ],
  },
  "versafiller-p8sbfy-psbf-combo": {
    tagline: "Cooler + bottle filler, 413 mm wide",
    blurb: "The compact hydration station: VersaCooler with a VersaFiller above it.",
    water: { label: "Chilled or non-chilled", tone: "brand" },
    bullets: ["Only 413 mm wide", "Fountain works from any of four push-pads", "P8SBFY chilled · PSBF non-chilled", "Freshield antimicrobial components"],
    specs: [
      ["Model code", "P8SBFY 501965E + 507012 (chilled) · PSBF 507305 (non-chilled)"],
      ["Size (H × W × D)", "960 × 413 × 473 mm"],
      ["Activation", "Bottle filler: touch-button · Fountain: four push-pads"],
      ["Cooling", "60 LPH at 10°C (P8SBFY) · non-refrigerated (PSBF)"],
      ["Power", "220–240 V, 50/60 Hz · 2.2 A · 450 W (P8SBFY)"],
      ["Alcove height", "330 mm"],
      ["Net weight", "31 kg (P8SBFY) · 16 kg (PSBF)"],
      ["Certifications", CERTS + ", WRAS"],
      ["Origin · warranty", ORIGIN],
    ],
  },
};
