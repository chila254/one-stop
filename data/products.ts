/**
 * The company's product catalogue, typed.
 *
 * A `type` in TypeScript is a shape description. Nothing exists at runtime —
 * it is only there so the editor and compiler can tell you when something
 * does not match.
 */

export type ProductCategory = "corporate" | "safety" | "uniforms" | "political" | "promotional";

export type Product = {
  id: string;
  name: string;
  /** Short line shown under the product name. */
  summary: string;
  category: ProductCategory;
  /** Longer description shown on the product's own page. */
  detail: string;
  /** Optional image URL (database products). Falls back to /products/{id}.webp. */
  imageUrl?: string;
  imageAlt?: string;
};

/** Human-readable label for each category. */
export const categoryLabels: Record<ProductCategory, string> = {
  corporate: "Corporate",
  safety: "Safety",
  uniforms: "Uniforms",
  political: "Political",
  promotional: "Promotional",
};

/**
 * Where a product's photograph lives. Database products may use an uploaded
 * URL; otherwise the file in /public/products named after the id is used.
 */
export function productImage(product: Product): string {
  return product.imageUrl && product.imageUrl !== ""
    ? product.imageUrl
    : `/products/${product.id}.webp`;
}

/** Describes the photo for screen readers and image search. */
export function productImageAlt(product: Product): string {
  return product.imageAlt && product.imageAlt !== ""
    ? product.imageAlt
    : `${product.name} — made by One Stop Garments, Nairobi`;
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
  },
  {
    id: "corporate-suits",
    name: "Corporate suits",
    summary: "Two- and three-piece suits for staff who meet clients.",
    detail:
      "Tailored suits in a range of wool-blend and poly-viscose fabrics, made to a consistent house cut for the whole team. Jackets, trousers, waistcoats and skirts can be ordered together or separately.",
    category: "corporate",
  },
  {
    id: "corporate-dresses-skirts",
    name: "Corporate dresses & skirts",
    summary: "Tailored dresses and skirts for front-office and hospitality teams.",
    detail:
      "Sheath dresses, shirt dresses and pencil skirts made to your colour and length. Every piece is cut from the same fabric lot so a team spread across branches still looks the same.",
    category: "corporate",
  },
  {
    id: "jackets",
    name: "Jackets",
    summary: "Softshell, bomber and fleece jackets for staff and field teams.",
    detail:
      "Zip-up corporate jackets in softshell or fleece, with your logo printed or embroidered on the chest or back. Useful for field teams, transit staff and everyday office wear.",
    category: "corporate",
  },
  {
    id: "maasai-fleece",
    name: "Maasai fleece",
    summary: "Warm Maasai-pattern fleece blankets and throws.",
    detail:
      "Soft, warm fleece in the bold Maasai shuka check. Popular for conferences, team gifts and events, with an optional embroidered or printed emblem and a carry strap.",
    category: "corporate",
  },

  /* ---------- Safety ---------- */
  {
    id: "reflector-jackets",
    name: "Reflector jackets",
    summary: "High-visibility jackets for field teams and night work.",
    detail:
      "High-visibility jackets and vests with reflector strips and printed or embroidered logo for field teams, security and night work.",
    category: "safety",
  },
  {
    id: "overalls",
    name: "Overalls",
    summary: "Bib-and-brace overalls for workshop, factory and site crews.",
    detail:
      "Hard-wearing cotton overalls with a bib pocket, chest pocket and reinforced seams. Made in your company colour with a printed name or logo on the bib or back.",
    category: "safety",
  },
  {
    id: "dust-coats",
    name: "Dust coats",
    summary: "Long cotton dust coats for warehouses and field teams.",
    detail:
      "Long button-front dust coats in khaki, navy or white. Easy to wear over work clothes and made for daily washing, with an emblem printed or embroidered on the chest.",
    category: "safety",
  },
  {
    id: "rain-coats",
    name: "Rain coats",
    summary: "Waterproof hooded rain coats for outdoor work.",
    detail:
      "Waterproof, hooded rain coats with sealed seams and a full-length front. A practical choice for delivery, security and field crews through the rainy season.",
    category: "safety",
  },

  /* ---------- Uniforms ---------- */
  {
    id: "scrubs",
    name: "Scrubs",
    summary: "Scrub tops and trousers for clinics, hospitals and care teams.",
    detail:
      "Soft, easy-wash scrub tops and trousers in your team colours. Available in a range of sizes with an optional embroidered emblem on the chest.",
    category: "uniforms",
  },
  {
    id: "school-uniforms",
    name: "School uniforms",
    summary: "Shirts, sweaters, skirts, shorts and PE kits for schools.",
    detail:
      "Complete school uniform sets made to a school's colours and crest — shirts, sweaters, skirts, shorts, trousers and PE kits. Sizes run from early years to senior school.",
    category: "uniforms",
  },
  {
    id: "hotel-uniforms",
    name: "Hotel uniforms",
    summary: "Front-desk, housekeeping, kitchen and waiting staff uniforms.",
    detail:
      "Coordinated uniforms for every hotel department: tailored front-desk suits and dresses, housekeeping tunics, kitchen jackets, waiter waistcoats and aprons. Fabrics are chosen for daily service and laundry.",
    category: "uniforms",
  },
  {
    id: "cabin-crew-uniforms",
    name: "Cabin crew uniforms",
    summary: "Tailored crew jackets, skirts, trousers and scarves.",
    detail:
      "Tailored cabin crew uniforms with matching jackets, skirts or trousers, blouses and scarves. Built to keep a neat, identical look across the whole crew.",
    category: "uniforms",
  },

  /* ---------- Political ---------- */
  {
    id: "polyester-caps",
    name: "Polyester caps",
    summary: "Lightweight printed caps for rallies and campaigns.",
    detail:
      "Lightweight polyester caps with a printed front panel and an adjustable back strap. The standard for campaign teams, field days and giveaways.",
    category: "political",
  },
  {
    id: "polyester-tshirts",
    name: "Polyester T-shirts",
    summary: "Quick-dry printed T-shirts for campaign teams and crowds.",
    detail:
      "Lightweight polyester T-shirts printed in your candidate's colours, front, back or both. Quick to dry and easy to pack in bulk for county-wide distribution.",
    category: "political",
  },
  {
    id: "lessos",
    name: "Lesos",
    summary: "Plain lesos in custom colours.",
    detail:
      "Plain solid-colour lesos with a simple border and your logo printed in the centre — a familiar campaign and community item across Kenya, and one of the cheapest ways to be seen. No all-over pattern; the cloth stays plain.",
    category: "political",
  },
  {
    id: "bandanas",
    name: "Bandanas",
    summary: "Plain bandanas in custom colours.",
    detail:
      "Plain solid-colour bandanas with a small printed logo, worn at rallies, fun runs and field events. A cheap, high-volume line for campaign crowds. No all-over pattern.",
    category: "political",
  },
  {
    id: "head-wraps",
    name: "Head wraps",
    summary: "Plain head wraps and scarves in campaign colours.",
    detail:
      "Plain solid-colour head wraps and headscarves in light fabric, with your logo printed in the centre. Packed flat for easy hand-out on the ground. No all-over pattern.",
    category: "political",
  },
  {
    id: "tote-bags",
    name: "Tote bags (light material)",
    summary: "Light non-woven tote bags for campaign giveaways.",
    detail:
      "Light non-woven tote bags with handles, printed on one or both sides. Cheap to produce in volume and easy for supporters to carry all day.",
    category: "political",
  },

  /* ---------- Promotional ---------- */
  {
    id: "promotional-tshirts-round-neck",
    name: "Round neck T-shirts",
    summary: "Round neck cotton T-shirts for campaigns and teams.",
    detail:
      "Round neck cotton T-shirts printed in your colours, front, back or both. A standard, low-cost line for campaigns, events and everyday team wear.",
    category: "promotional",
  },
  {
    id: "promotional-tshirts-vneck",
    name: "V-neck cotton T-shirts",
    summary: "V-neck cotton T-shirts for staff and campaign teams.",
    detail:
      "V-neck cotton T-shirts in your colours, with your logo printed or embroidered on the chest or back. A neat option for front-of-house and campaign teams.",
    category: "promotional",
  },
  {
    id: "promotional-tshirts-dri-fit",
    name: "Dri-fit T-shirts",
    summary: "Quick-dry dri-fit T-shirts for active teams.",
    detail:
      "Lightweight dri-fit T-shirts that dry fast and stay comfortable in heat. Printed or embroidered with your logo for sports, events and field teams.",
    category: "promotional",
  },
  {
    id: "promotional-polos-cotton",
    name: "Cotton polos",
    summary: "Cotton polo shirts for staff and teams.",
    detail:
      "Cotton polo shirts with a collar and two- or three-button placket, in your colours, with an embroidered or printed logo. A smart everyday option for office and field teams.",
    category: "promotional",
  },
  {
    id: "promotional-polos-drifit",
    name: "Dri-fit polos",
    summary: "Quick-dry polo shirts for active teams.",
    detail:
      "Dri-fit polo shirts that keep cool in heat, with an embroidered or printed logo. Good for sports, events and outdoor staff.",
    category: "promotional",
  },
  {
    id: "promotional-polos-long-sleeved",
    name: "Long sleeved polos",
    summary: "Long sleeve polo shirts for cooler weather.",
    detail:
      "Long sleeved polo shirts in cotton or dri-fit fabric, with an embroidered or printed logo. A practical choice for cooler mornings and outdoor work.",
    category: "promotional",
  },
  {
    id: "promotional-baseball-caps",
    name: "Baseball caps",
    summary: "Printed or embroidered baseball caps.",
    detail:
      "Baseball caps with an adjustable back strap, printed or embroidered with your logo. A popular giveaway for campaigns, events and teams.",
    category: "promotional",
  },
  {
    id: "promotional-bucket-hats",
    name: "Bucket hats",
    summary: "Printed bucket hats for events and campaigns.",
    detail:
      "Bucket hats in your colours, printed or embroidered with your logo. Comfortable for outdoor events, field work and giveaways.",
    category: "promotional",
  },
  {
    id: "promotional-sun-visors",
    name: "Sun visors",
    summary: "Printed sun visors for outdoor events.",
    detail:
      "Sun visors with an adjustable strap, printed or embroidered with your logo. A light, low-cost item for outdoor campaigns and events.",
    category: "promotional",
  },
  {
    id: "promotional-tote-bags",
    name: "Tote bags",
    summary: "Tote bags for giveaways and promotions.",
    detail:
      "Tote bags in cloth or non-woven material, printed on one or both sides. Useful for giveaways, events and everyday carry.",
    category: "promotional",
  },
  {
    id: "promotional-hoodies-sweatshirts",
    name: "Hoodies & sweatshirts",
    summary: "Hoodies and sweatshirts for teams and events.",
    detail:
      "Hoodies and sweatshirts in your colours, with your logo printed or embroidered on the chest or back. Warm, comfortable and easy to order in bulk.",
    category: "promotional",
  },
  {
    id: "promotional-tracksuits",
    name: "Tracksuits",
    summary: "Tracksuits for sports and field teams.",
    detail:
      "Tracksuit sets with jacket and trousers in your colours, with your logo printed or embroidered. A practical choice for sports, schools and field teams.",
    category: "promotional",
  },
  {
    id: "promotional-fleece-blankets",
    name: "Fleece blankets",
    summary: "Fleece blankets for giveaways and gifts.",
    detail:
      "Soft fleece blankets, plain or printed, with an optional embroidered or printed emblem. A warm gift for events, conferences and team giveaways.",
    category: "promotional",
  },
  {
    id: "promotional-scarfs",
    name: "Scarfs",
    summary: "Scarfs in your colours for teams and events.",
    detail:
      "Scarfs in your colours, plain or printed, with an optional logo. A simple, low-cost item for teams, events and giveaways.",
    category: "promotional",
  },
];

/** All products in one category. */
export function filterByCategory(category: ProductCategory): Product[] {
  return products.filter((product) => product.category === category);
}

/** Look one product up by its id. */
export function getProductById(id: string): Product | undefined {
  return products.find((product) => product.id === id);
}
