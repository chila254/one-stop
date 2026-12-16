/**
 * The company's product catalogue, typed.
 *
 * A `type` in TypeScript is a shape description. Nothing exists at runtime —
 * it is only there so the editor and compiler can tell you when something
 * does not match.
 */

export type ProductCategory = "corporate" | "safety" | "uniforms" | "political";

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
  /** Text shown when there is no fixed price. */
  priceNote?: string;
  /** Minimum order quantity, if the item has one. */
  minimumQuantity?: number;
  /** Longer description shown on the product's own page. */
  detail: string;
};

/** Human-readable label for each category. */
export const categoryLabels: Record<ProductCategory, string> = {
  corporate: "Corporate",
  safety: "Safety",
  uniforms: "Uniforms",
  political: "Political",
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
  return `${product.name} in a studio shot, made for One Stop Garments`;
}

export const products: Product[] = [
  /* ---------- Corporate ---------- */
  {
    id: "corporate-shirts-blouses",
    name: "Corporate shirts & blouses",
    summary: "Tailored work shirts and blouses for office and front-of-house teams.",
    detail:
      "Long- and short-sleeve shirts and blouses cut in a tailored fit. Choose the fabric, collar style and colour, then add embroidery or a print on the chest, sleeve or back. Sizes run from XS to 4XL.",
    category: "corporate",
    minimumQuantity: 1000,
  },
  {
    id: "corporate-suits",
    name: "Corporate suits",
    summary: "Two- and three-piece suits for staff who meet clients.",
    detail:
      "Tailored suits in a range of wool-blend and poly-viscose fabrics, made to a consistent house cut for the whole team. Jackets, trousers, waistcoats and skirts can be ordered together or separately.",
    category: "corporate",
    minimumQuantity: 1000,
  },
  {
    id: "corporate-dresses-skirts",
    name: "Corporate dresses & skirts",
    summary: "Tailored dresses and skirts for front-office and hospitality teams.",
    detail:
      "Sheath dresses, shirt dresses and pencil skirts made to your colour and length. Every piece is cut from the same fabric lot so a team spread across branches still looks the same.",
    category: "corporate",
    minimumQuantity: 1000,
  },
  {
    id: "jackets",
    name: "Jackets",
    summary: "Softshell, bomber and fleece jackets for staff and field teams.",
    detail:
      "Zip-up corporate jackets in softshell or fleece, with your logo printed or embroidered on the chest or back. Useful for field teams, transit staff and everyday office wear.",
    category: "corporate",
    minimumQuantity: 1000,
  },
  {
    id: "maasai-fleece",
    name: "Maasai fleece",
    summary: "Warm Maasai-pattern fleece blankets and throws.",
    detail:
      "Soft, warm fleece in the bold Maasai shuka check. Popular for conferences, team gifts and events, with an optional embroidered or printed emblem and a carry strap.",
    category: "corporate",
    minimumQuantity: 1000,
  },

  /* ---------- Safety ---------- */
  {
    id: "reflector-jackets",
    name: "Reflector jackets",
    summary: "High-visibility jackets for field teams and night work.",
    detail:
      "High-visibility jackets and vests with reflector strips and printed or embroidered logo for field teams, security and night work.",
    category: "safety",
    priceFrom: 150,
    priceTo: 250,
    minimumQuantity: 1000,
  },
  {
    id: "overalls",
    name: "Overalls",
    summary: "Bib-and-brace overalls for workshop, factory and site crews.",
    detail:
      "Hard-wearing cotton overalls with a bib pocket, chest pocket and reinforced seams. Made in your company colour with a printed name or logo on the bib or back.",
    category: "safety",
    minimumQuantity: 1000,
  },
  {
    id: "dust-coats",
    name: "Dust coats",
    summary: "Long cotton dust coats for warehouses and field teams.",
    detail:
      "Long button-front dust coats in khaki, navy or white. Easy to wear over work clothes and made for daily washing, with an emblem printed or embroidered on the chest.",
    category: "safety",
    minimumQuantity: 1000,
  },
  {
    id: "rain-coats",
    name: "Rain coats",
    summary: "Waterproof hooded rain coats for outdoor work.",
    detail:
      "Waterproof, hooded rain coats with sealed seams and a full-length front. A practical choice for delivery, security and field crews through the rainy season.",
    category: "safety",
    minimumQuantity: 1000,
  },

  /* ---------- Uniforms ---------- */
  {
    id: "scrubs",
    name: "Scrubs",
    summary: "Scrub tops and trousers for clinics, hospitals and care teams.",
    detail:
      "Soft, easy-wash scrub tops and trousers in your team colours. Available in a range of sizes with an optional embroidered emblem on the chest.",
    category: "uniforms",
    minimumQuantity: 1000,
  },
  {
    id: "school-uniforms",
    name: "School uniforms",
    summary: "Shirts, sweaters, skirts, shorts and PE kits for schools.",
    detail:
      "Complete school uniform sets made to a school's colours and crest — shirts, sweaters, skirts, shorts, trousers and PE kits. Sizes run from early years to senior school.",
    category: "uniforms",
    minimumQuantity: 1000,
  },
  {
    id: "hotel-uniforms",
    name: "Hotel uniforms",
    summary: "Front-desk, housekeeping, kitchen and waiting staff uniforms.",
    detail:
      "Coordinated uniforms for every hotel department: tailored front-desk suits and dresses, housekeeping tunics, kitchen jackets, waiter waistcoats and aprons. Fabrics are chosen for daily service and laundry.",
    category: "uniforms",
    minimumQuantity: 1000,
  },
  {
    id: "cabin-crew-uniforms",
    name: "Cabin crew uniforms",
    summary: "Tailored crew jackets, skirts, trousers and scarves.",
    detail:
      "Tailored cabin crew uniforms with matching jackets, skirts or trousers, blouses and scarves. Built to keep a neat, identical look across the whole crew.",
    category: "uniforms",
    minimumQuantity: 1000,
  },

  /* ---------- Political ---------- */
  {
    id: "polyester-caps",
    name: "Polyester caps",
    summary: "Lightweight printed caps for rallies and campaigns.",
    detail:
      "Lightweight polyester caps with a printed front panel and an adjustable back strap. The standard for campaign teams, field days and giveaways.",
    category: "political",
    priceFrom: 180,
    priceTo: 230,
    minimumQuantity: 1000,
  },
  {
    id: "polyester-tshirts",
    name: "Polyester T-shirts",
    summary: "Quick-dry printed T-shirts for campaign teams and crowds.",
    detail:
      "Lightweight polyester T-shirts printed in your candidate's colours, front, back or both. Quick to dry and easy to pack in bulk for county-wide distribution.",
    category: "political",
    priceFrom: 200,
    priceTo: 350,
    minimumQuantity: 1000,
  },
  {
    id: "lessos",
    name: "Lesos",
    summary: "Printed lesos for community events and campaign teams.",
    detail:
      "Printed lesos in your colours and pattern — a familiar campaign and community item across Kenya, and one of the cheapest ways to be seen.",
    category: "political",
    priceFrom: 450,
    minimumQuantity: 1000,
  },
  {
    id: "bandanas",
    name: "Bandanas",
    summary: "Printed bandanas in custom colours.",
    detail:
      "Printed bandanas in your colours, worn at rallies, fun runs and field events. A cheap, high-volume line for campaign crowds.",
    category: "political",
    minimumQuantity: 1000,
  },
  {
    id: "head-wraps",
    name: "Head wraps",
    summary: "Printed head wraps and scarves in campaign colours.",
    detail:
      "Printed head wraps and headscarves in light fabric, made in your campaign colours and pattern. Packed flat for easy hand-out on the ground.",
    category: "political",
    minimumQuantity: 1000,
  },
  {
    id: "tote-bags",
    name: "Tote bags (light material)",
    summary: "Light non-woven tote bags for campaign giveaways.",
    detail:
      "Light non-woven tote bags with handles, printed on one or both sides. Cheap to produce in volume and easy for supporters to carry all day.",
    category: "political",
    minimumQuantity: 1000,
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

/** All products in one category. */
export function filterByCategory(category: ProductCategory): Product[] {
  return products.filter((product) => product.category === category);
}

/** Look one product up by its id. */
export function getProductById(id: string): Product | undefined {
  return products.find((product) => product.id === id);
}
