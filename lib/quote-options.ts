import { site } from "@/data/site";
import type { Product } from "@/data/products";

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

