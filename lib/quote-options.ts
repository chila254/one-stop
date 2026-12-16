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
  /** Size → count, only for sized lines (shirts, uniforms…). Sums to quantity. */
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

/** Lines sold in a size run. Caps are adjustable, lesos, bandanas, head
    wraps and tote bags are one size, so they are deliberately not here. */
const SIZED_PRODUCT_IDS = new Set([
  "corporate-shirts-blouses",
  "corporate-suits",
  "corporate-dresses-skirts",
  "jackets",
  "reflector-jackets",
  "overalls",
  "dust-coats",
  "rain-coats",
  "scrubs",
  "school-uniforms",
  "hotel-uniforms",
  "cabin-crew-uniforms",
  "polyester-tshirts",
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
  Where the artwork goes, per product. The label changes with the item:
  shirts take a chest or back print, bags print on one or both sides, caps
  on the front panel. Lines with one obvious answer return a single option
  and the form shows it as fixed text instead of a checkbox.
*/
export function placementOptions(product: Product): {
  label: string;
  options: string[];
} {
  switch (product.id) {
    case "polyester-caps":
      return { label: "Print positions", options: ["Front panel"] };
    case "lessos":
      return { label: "Print positions", options: ["Full print pattern"] };
    case "bandanas":
    case "head-wraps":
      return { label: "Print positions", options: ["Full print"] };
    case "tote-bags":
      return { label: "Print positions", options: ["One side", "Both sides"] };
    case "corporate-suits":
    case "jackets":
    case "corporate-dresses-skirts":
      return { label: "Emblem positions", options: ["Left chest only"] };
    case "maasai-fleece":
      return { label: "Emblem positions", options: ["Corner emblem", "Centre emblem"] };
    default:
      return {
        label: "Print positions",
        options: ["Left chest", "Right chest", "Front and back"],
      };
  }
}

/** How the quantity is counted: pieces for every garment line. */
export function quantityUnit(): string {
  return "pieces";
}

/** Starting quantity when a line is first added to the basket. */
export function defaultQuantity(product: Product): number {
  return product.minimumQuantity ?? site.minimumRun;
}

/** Step for the quantity input. */
export function quantityStep(): number {
  return 100;
}

/** Minimum acceptable quantity for a line (1 where no minimum is published). */
export function minimumQuantity(product: Product): number {
  return product.minimumQuantity ?? 1;
}

/*
  Indicative per-unit range for basket totals. Returns null for quote-only
  lines, which cannot be totalled until we price them by hand.
*/
export function unitRange(product: Product): [number, number] | null {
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
  ("uniform", "safety", "campaign") rarely appear verbatim in the
  catalogue copy, so each line carries its own vocabulary.
*/
export const PRODUCT_SEARCH_TERMS: Record<string, string> = {
  "corporate-shirts-blouses": "office shirt blouse officewear staff uniform formal",
  "corporate-suits": "suit blazer trouser office formal corporate uniform",
  "corporate-dresses-skirts": "dress skirt officewear formal female staff uniform",
  jackets: "softshell fleece bomber jacket outdoor staff gift",
  "maasai-fleece": "blanket shuka throw fleece gift conference culture",
  "reflector-jackets": "hi-vis safety security field night reflective vest",
  overalls: "dungarees workwear factory workshop site builder garage",
  "dust-coats": "warehouse workwear long coat lab cleaner field",
  "rain-coats": "waterproof hood rain wet season outdoor delivery",
  scrubs: "medical nurse doctor hospital clinic healthcare theatre",
  "school-uniforms": "school pupils students sweater shirt shorts skirt pe",
  "hotel-uniforms": "hotel restaurant waiter housekeeping chef kitchen hospitality",
  "cabin-crew-uniforms": "airline aviation crew flight attendant air hostess travel",
  "polyester-caps": "rally campaign giveaway field day promotion headwear cap",
  "polyester-tshirts": "uniform polo staff rally campaign shirt team t-shirt",
  lessos: "campaign community rally women groups events dera",
  bandanas: "rally fun run event campaign headscarf",
  "head-wraps": "headscarf scarf campaign women rally event",
  "tote-bags": "event giveaway retail shopping conference bag carry light non-woven",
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
