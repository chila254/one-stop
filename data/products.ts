/**
 * The company's product catalogue, typed.
 *
 * A `type` in TypeScript is a shape description. Nothing exists at runtime —
 * it is only there so the editor and compiler can tell you when something
 * does not match. If you forget `name` on a product, TypeScript errors
 * immediately instead of the page rendering broken.
 */

export type ProductCategory =
  | "apparel"
  | "headwear"
  | "accessories"
  | "outdoor"
  | "vehicle";

export type Product = {
  id: string;
  name: string;
  /** Short line shown under the product name. */
  summary: string;
  category: ProductCategory;
  /** Lowest unit price in Ksh. Optional: some items are quote-only. */
  priceFrom?: number;
  /** Highest unit price in Ksh. Optional. */
  priceTo?: number;
  /** Text shown when there is no fixed price, e.g. vehicle wraps. */
  priceNote?: string;
  /** Minimum order quantity, if the item has one. */
  minimumQuantity?: number;
  /** Longer description shown on the product's own page. */
  detail: string;
};

/** Human-readable label for each category. */
export const categoryLabels: Record<ProductCategory, string> = {
  apparel: "Apparel",
  headwear: "Headwear",
  accessories: "Accessories",
  outdoor: "Outdoor & Event",
  vehicle: "Vehicle & Signage",
};

/**
 * Where a product's photograph lives. Every line has a matching file in
 * /public/products named after its id, so nothing else needs a path field.
 */
export function productImage(product: Product): string {
  return `/products/${product.id}.webp`;
}

/** Describes the photo for screen readers and image search. */
export function productImageAlt(product: Product): string {
  return `${product.name} in a studio shot, printed with a client logo`;
}

export const products: Product[] = [
  {
    id: "caps",
    name: "Caps",
    summary: "Printed caps with party or company logos.",
    detail:
      "Structured cotton-twill caps with a printed front panel and an adjustable strap at the back. The default for campaign teams, field days and giveaway kits.",
    category: "headwear",
    priceFrom: 180,
    priceTo: 230,
    minimumQuantity: 1000,
  },
  {
    id: "sun-visors",
    name: "Sun visors",
    summary: "Lightweight visors for outdoor events and rallies.",
    detail:
      "Open-top visors with a printed band and brim, made for crowds standing in the sun all day. Cheaper than a full cap and easier to pack in bulk.",
    category: "headwear",
    priceFrom: 180,
    priceTo: 200,
    minimumQuantity: 1000,
  },
  {
    id: "bucket-hats",
    name: "Bucket hats",
    summary: "All-round brim hats, ideal for field days and promotions.",
    detail:
      "Soft bucket hats with an all-round brim and a printed band. A step up from a standard cap, and popular with campaign and event teams.",
    category: "headwear",
    priceFrom: 220,
    priceTo: 250,
    minimumQuantity: 1000,
  },
  {
    id: "t-shirts",
    name: "T-shirts & polos",
    summary: "Round-neck and polo shirts branded with logos or candidate imagery.",
    detail:
      "Round-neck and polo shirts in your colours, printed front, back or both. Tell us the fabric weight you want and we will match it to your budget.",
    category: "apparel",
    priceFrom: 200,
    priceTo: 350,
    minimumQuantity: 1000,
  },
  {
    id: "hoodies",
    name: "Hoodies",
    summary: "Warm branded hoodies for staff, volunteers and giveaways.",
    detail:
      "Fleece-lined hoodies with a printed chest or back, from small to 4XL. Good for cold morning activations and long campaign days.",
    category: "apparel",
    minimumQuantity: 1000,
  },
  {
    id: "jerseys",
    name: "Custom jerseys",
    summary: "Team and event jerseys with full-colour printing.",
    detail:
      "Full-colour jerseys for teams, tournaments and sponsor activations. Names and numbers printed as part of the artwork.",
    category: "apparel",
  },
  {
    id: "reflector-jackets",
    name: "Reflector jackets",
    summary: "High-visibility jackets for field teams and night activations.",
    detail:
      "High-visibility vests and jackets with printed branding for field teams, security and night activations. Reflector strips are standard.",
    category: "apparel",
    priceFrom: 150,
    priceTo: 250,
    minimumQuantity: 1000,
  },
  {
    id: "half-jackets",
    name: "Half jackets",
    summary: "Branded half jackets for staff uniforms.",
    detail:
      "Two-tone half jackets used as staff uniform for guards, drivers and field crews. Printed with your logo on the chest and back.",
    category: "apparel",
    priceFrom: 2200,
    minimumQuantity: 1000,
  },
  {
    id: "aprons",
    name: "Aprons",
    summary: "Branded aprons for hospitality, retail and promo staff.",
    detail:
      "Cotton and polyester aprons for restaurants, salons, supermarkets and promo staff, printed with your logo in one or two colours.",
    category: "apparel",
    priceFrom: 200,
    minimumQuantity: 1000,
  },
  {
    id: "lessos",
    name: "Lessos",
    summary: "Printed lessos for community events and campaign teams.",
    detail:
      "Printed lessos in your colours and pattern — a familiar campaign and community item across Kenya, and one of the cheapest ways to be seen.",
    category: "apparel",
    priceFrom: 450,
    minimumQuantity: 1000,
  },
  {
    id: "wristbands",
    name: "Wristbands",
    summary: "Silicone and fabric wristbands in custom colours.",
    detail:
      "Silicone and fabric wristbands with debossed or printed branding. Used as giveaways at rallies and as entry bands at events.",
    category: "accessories",
    priceFrom: 50,
    minimumQuantity: 1000,
  },
  {
    id: "keyholders",
    name: "Keyholders",
    summary: "Branded keyholders for corporate gifting.",
    detail:
      "Printed keyholders in several shapes — a low-cost giveaway that survives in people's pockets long after the event.",
    category: "accessories",
    priceFrom: 80,
    priceTo: 250,
    minimumQuantity: 1000,
  },
  {
    id: "tote-bags",
    name: "Tote bags",
    summary: "Reusable branded tote bags for events and retail.",
    detail:
      "Reusable tote bags in canvas or non-woven fabric, printed on one or both sides. A giveaway people actually carry.",
    category: "accessories",
    priceFrom: 300,
    priceTo: 500,
    minimumQuantity: 1000,
  },
  {
    id: "drawstring-bags",
    name: "Drawstring bags",
    summary: "Light drawstring bags for gyms, schools and giveaways.",
    detail:
      "Light drawstring bags for gyms, schools and giveaways, printed on one side. Cheaper than a tote and easier to hand out by the hundred.",
    category: "accessories",
  },
  {
    id: "bandanas",
    name: "Bandanas",
    summary: "Printed bandanas in custom colours.",
    detail:
      "Printed bandanas in your colours, worn at rallies, fun runs and field events.",
    category: "accessories",
  },
  {
    id: "parasols",
    name: "Parasols",
    summary: "Branded parasols for outdoor activations.",
    detail:
      "Branded parasols with printed panels for outdoor activations and campaign stops. Supplied with a stand for the ground.",
    category: "outdoor",
    priceFrom: 2500,
    minimumQuantity: 1000,
  },
  {
    id: "umbrellas",
    name: "Umbrellas",
    summary: "Corporate umbrellas with printed panels.",
    detail:
      "Corporate umbrellas with printed panels — a gift that gets used the whole rainy season, which is exactly why it works.",
    category: "outdoor",
  },
  {
    id: "vehicle-branding",
    name: "Vehicle branding",
    summary: "Full or partial wraps that turn vehicles into moving adverts.",
    detail:
      "Full or partial wraps, applied and finished in-house and priced per square metre. Send us the vehicle model and we will quote from its measurements.",
    category: "vehicle",
    priceFrom: 800,
    priceNote: "per m²",
  },
  {
    id: "street-poles",
    name: "Street poles",
    summary: "Pole branding for high-traffic roads and junctions.",
    detail:
      "Pole banners on high-traffic junctions. We handle production and installation, and can arrange the rental period for you.",
    category: "vehicle",
    priceFrom: 5000,
    priceNote: "rental; production from Ksh 6,000",
  },
];

/**
 * Turns a numeric price into the label shown in the UI.
 * Returns a sensible fallback when the product is quote-only.
 */
export function formatPrice(product: Product): string {
  const { priceFrom, priceTo, priceNote } = product;

  if (priceFrom === undefined) {
    return "Request a quote";
  }

  const range =
    priceTo !== undefined
      ? `Ksh ${priceFrom.toLocaleString()} – ${priceTo.toLocaleString()}`
      : `From Ksh ${priceFrom.toLocaleString()}`;

  return priceNote ? `${range} ${priceNote}` : range;
}

/**
 * All products in one category, e.g. `filterByCategory("headwear")`.
 *
 * DAY 2 LESSON — function parameter and return types:
 * The parameter is typed `ProductCategory` (the union), not `string`, so
 * `filterByCategory("hats")` is a compile error instead of silently
 * returning an empty list. The return type `Product[]` promises callers
 * exactly what they'll get.
 */
export function filterByCategory(category: ProductCategory): Product[] {
  return products.filter((product) => product.category === category);
}

/**
 * Look one product up by its id.
 *
 * DAY 2 LESSON — `Product | undefined` and type narrowing:
 * `Array.find` returns `T | undefined` when nothing matches. The honest
 * return type forces every caller to narrow before using the value:
 *
 *   const caps = getProductById("caps");
 *   if (caps !== undefined) { caps.name } // OK, narrowed to Product
 *   caps.name                             // Error: possibly undefined
 *
 * That friction is the point — a missing product is a bug you want caught
 * at compile time, not a crash (or worse, a silent blank) in production.
 */
export function getProductById(id: string): Product | undefined {
  return products.find((product) => product.id === id);
}
