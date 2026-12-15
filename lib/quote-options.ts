import { site } from "@/data/site";
import {
  categoryLabels,
  getProductById,
  type Product,
} from "@/data/products";

/*
  Shared vocabulary for the quote basket and the structured quote fields.

  One basket line is one product with everything a salesperson needs to
  price it without a follow-up message: how many, in what sizes, in which
  garment colours, and where the artwork goes. County and deadline belong
  to the whole quote, not to a line, so they live alongside the basket.
*/

export type BasketLine = {
  productId: string;
  quantity: number;
  /** Size → count, only for sized lines (tees, hoodies…). Sums to quantity. */
  sizes: Partial<Record<string, number>>;
  /** Print positions / coverage chosen for this line. */
  placements: string[];
  /** Garment colours picked from the swatch chips. */
  colours: string[];
  /** Free-text colour note, e.g. "purple body, white sleeves". */
  colourNote: string;
};

export type QuoteDetails = {
  /** Delivery county, or "Collect from the Nairobi workshop". */
  county: string;
  /** Needed-by date, ISO `yyyy-mm-dd`, or "" when not set. */
  deadline: string;
};

export const GARMENT_SIZES = [
  "XS",
  "S",
  "M",
  "L",
  "XL",
  "2XL",
  "3XL",
  "4XL",
] as const;

/** Lines sold in a size run. Caps are adjustable and lessos are one size,
    so they are deliberately not here. */
const SIZED_PRODUCT_IDS = new Set([
  "t-shirts",
  "hoodies",
  "jerseys",
  "reflector-jackets",
  "half-jackets",
]);

export function isSizedProduct(product: Product): boolean {
  return SIZED_PRODUCT_IDS.has(product.id);
}

export function sizeTotal(line: BasketLine): number {
  return Object.values(line.sizes).reduce<number>(
    (sum, count) => sum + (count ?? 0),
    0,
  );
}

/** True when a size breakdown has been started but does not yet add up. */
export function sizesIncomplete(line: BasketLine): boolean {
  const total = sizeTotal(line);
  return total > 0 && total !== line.quantity;
}

export const COLLECT_COUNTY = "Collect from the Nairobi workshop";

export const COUNTIES = [
  "Mombasa",
  "Kwale",
  "Kilifi",
  "Tana River",
  "Lamu",
  "Taita Taveta",
  "Garissa",
  "Wajir",
  "Mandera",
  "Marsabit",
  "Isiolo",
  "Meru",
  "Tharaka Nithi",
  "Embu",
  "Kitui",
  "Machakos",
  "Makueni",
  "Nyandarua",
  "Nyeri",
  "Kirinyaga",
  "Murang'a",
  "Kiambu",
  "Turkana",
  "West Pokot",
  "Samburu",
  "Trans Nzoia",
  "Uasin Gishu",
  "Elgeyo-Marakwet",
  "Nandi",
  "Baringo",
  "Laikipia",
  "Nakuru",
  "Narok",
  "Kajiado",
  "Kericho",
  "Bomet",
  "Kakamega",
  "Vihiga",
  "Bungoma",
  "Busia",
  "Siaya",
  "Kisumu",
  "Homa Bay",
  "Migori",
  "Kisii",
  "Nyamira",
  "Nairobi",
] as const;

/** Quick-pick garment colours. Anything else can be typed in the note. */
export const COLOUR_SUGGESTIONS = [
  "Black",
  "White",
  "Navy",
  "Royal blue",
  "Red",
  "Green",
  "Yellow",
  "Purple",
  "Orange",
  "Teal",
  "Pink",
  "Grey",
] as const;

/*
  Where the artwork goes, per product. The label changes with the trade:
  apparel is printed front/back, bags on one or both sides, a vehicle is
  wrapped fully or partly, and a pole banner is single- or double-sided.
  Lines with one obvious answer return a single option and the form
  shows it as fixed text instead of a checkbox with nothing to choose.
*/
export function placementOptions(product: Product): {
  label: string;
  options: string[];
} {
  switch (product.id) {
    case "vehicle-branding":
      return {
        label: "Coverage",
        options: ["Full wrap", "Partial wrap", "Side panels", "Bonnet, doors and back"],
      };
    case "street-poles":
      return {
        label: "Banner sides",
        options: ["Single-sided", "Double-sided"],
      };
    case "wristbands":
      return { label: "Decoration", options: ["Printed", "Debossed"] };
    case "tote-bags":
    case "drawstring-bags":
      return { label: "Print positions", options: ["One side", "Both sides"] };
    case "parasols":
    case "umbrellas":
      return {
        label: "Print positions",
        options: ["All panels printed", "Alternate panels printed"],
      };
    case "caps":
      return { label: "Print positions", options: ["Front panel"] };
    case "sun-visors":
      return { label: "Print positions", options: ["Printed band and brim"] };
    case "bucket-hats":
      return { label: "Print positions", options: ["Printed band"] };
    case "aprons":
      return { label: "Print positions", options: ["Front"] };
    case "lessos":
      return { label: "Print positions", options: ["Full print pattern"] };
    case "bandanas":
      return { label: "Print positions", options: ["Full print"] };
    case "keyholders":
      return { label: "Print positions", options: ["One side printed"] };
    default:
      return {
        label: "Print positions",
        options: ["Front only", "Back only", "Front and back"],
      };
  }
}

/** How the quantity is counted: pieces for almost everything. */
export function quantityUnit(product: Product): string {
  if (product.id === "vehicle-branding") return "m²";
  if (product.id === "street-poles") return "poles";
  return "pieces";
}

/** Starting quantity when a line is first added to the basket. */
export function defaultQuantity(product: Product): number {
  if (product.id === "vehicle-branding") return 10;
  if (product.id === "street-poles") return 10;
  return product.minimumQuantity ?? site.minimumRun;
}

/** Step for the quantity input: wraps and poles move by ones. */
export function quantityStep(product: Product): number {
  return product.id === "vehicle-branding" || product.id === "street-poles"
    ? 1
    : 100;
}

/** Minimum acceptable quantity for a line (1 where no minimum is published). */
export function minimumQuantity(product: Product): number {
  return product.minimumQuantity ?? 1;
}

/*
  Indicative per-unit range for basket totals. Street poles are special:
  the rate card splits them into Ksh 5,000 rental + Ksh 6,000 production,
  and the estimator already totals them at Ksh 11,000 per pole, so the
  basket does the same instead of quoting the rental half alone.
  Returns null for quote-only lines.
*/
export function unitRange(product: Product): [number, number] | null {
  if (product.id === "street-poles") return [11000, 11000];
  if (product.priceFrom === undefined) return null;
  return [product.priceFrom, product.priceTo ?? product.priceFrom];
}

export const KSH = (value: number) => `Ksh ${Math.round(value).toLocaleString()}`;

/*
  Indicative basket totals from unitRange(), shared by the basket drawer
  and the estimator so the two never disagree. Quote-only lines cannot be
  totalled and are counted separately.
*/
export function basketTotals(lines: BasketLine[]): {
  low: number;
  high: number;
  pricedCount: number;
  quoteOnlyCount: number;
} {
  let low = 0;
  let high = 0;
  let pricedCount = 0;
  let quoteOnlyCount = 0;
  for (const line of lines) {
    const product = getProductById(line.productId);
    if (product === undefined) continue;
    const range = unitRange(product);
    if (range === null) {
      quoteOnlyCount += 1;
      continue;
    }
    pricedCount += 1;
    low += range[0] * line.quantity;
    high += range[1] * line.quantity;
  }
  return { low, high, pricedCount, quoteOnlyCount };
}

/*
  Extra search words per product: the occasions buyers actually type
  ("rally", "uniform", "giveaway") rarely appear verbatim in the
  catalogue copy, so each line carries its own vocabulary.
*/
export const PRODUCT_SEARCH_TERMS: Record<string, string> = {
  caps: "rally campaign giveaway field day promotion headwear",
  "sun-visors": "rally outdoor event sun shade campaign",
  "bucket-hats": "field day promotion campaign outdoor event",
  "t-shirts": "uniform polo staff rally campaign branding shirt team",
  hoodies: "staff uniform giveaway volunteers warm winter team",
  jerseys: "team sports tournament sponsor football match",
  "reflector-jackets": "hi-vis safety security field night reflective vest",
  "half-jackets": "uniform staff guards drivers jacket team",
  aprons: "hospitality restaurant salon supermarket promo staff uniform kitchen",
  lessos: "campaign community rally women groups events dera",
  wristbands: "event giveaway rally entry conference festival",
  keyholders: "corporate gift giveaway keyring branding",
  "tote-bags": "event giveaway retail shopping conference bag carry",
  "drawstring-bags": "gym school giveaway sports bag drawstring",
  bandanas: "rally fun run event campaign headscarf",
  parasols: "outdoor activation campaign shade umbrella stand event",
  umbrellas: "corporate gift rainy season activation umbrella outdoor",
  "vehicle-branding": "fleet van wrap signage advert vehicle car stickers",
  "street-poles": "roadside junction advertising banner pole signage",
};

/** Everything a catalogue search should match against, lowercased. */
export function productSearchText(product: Product): string {
  return [
    product.name,
    product.summary,
    product.detail,
    categoryLabels[product.category],
    PRODUCT_SEARCH_TERMS[product.id] ?? "",
  ]
    .join(" ")
    .toLowerCase();
}

