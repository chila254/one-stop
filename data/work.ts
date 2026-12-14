/**
 * Selected work shown on /work.
 *
 * Every entry names the product lines used, so the gallery is also a route
 * into the catalogue — someone who likes a photo can price the same mix.
 * The photography is conceptual until the company's own job photos arrive.
 */

export type WorkCategory = "campaign" | "corporate" | "events" | "signage" | "production";

export type WorkItem = {
  slug: string;
  title: string;
  category: WorkCategory;
  /** The one-line outcome, e.g. "12,000 caps across 47 counties". */
  outcome: string;
  description: string;
  image: string;
  alt: string;
  /** Product ids from data/products.ts. */
  products: string[];
};

export const workCategoryLabels: Record<WorkCategory, string> = {
  campaign: "Campaigns",
  corporate: "Corporate",
  events: "Events",
  signage: "Vehicle & signage",
  production: "Production",
};

export const work: WorkItem[] = [
  {
    slug: "rally-day-caps",
    title: "Rally day, in matching caps",
    category: "campaign",
    outcome: "12,000 caps and tees, delivered three days early",
    description:
      "A county-wide launch needed one look across the whole crowd. We printed caps, tees and bandanas to a single colour reference and packed them by county so distribution on the day took minutes.",
    image: "/work/campaign-crowd.webp",
    alt: "A large crowd seen from behind wearing matching orange and navy caps and plain white t-shirts",
    products: ["caps", "t-shirts", "bandanas"],
  },
  {
    slug: "onboarding-kit",
    title: "A welcome kit for new branches",
    category: "corporate",
    outcome: "A five-piece kit, packed flat for courier",
    description:
      "Cap, tee, tote, wristbands and keyholder in one kit — packed flat, labelled by branch, and restocked every quarter as the network grew.",
    image: "/work/merchandise-kit.webp",
    alt: "Flat-lay of a navy cap, white t-shirt, canvas tote, wristbands and lanyard, all printed with the same orange mark",
    products: ["caps", "t-shirts", "tote-bags", "wristbands", "keyholders"],
  },
  {
    slug: "branch-uniforms",
    title: "Front-of-house, one uniform",
    category: "corporate",
    outcome: "Polos for 40 branches, sized and sealed per person",
    description:
      "A retail group wanted every branch to look identical without holding stock at each site. Each polo was printed, sized, bagged and labelled with a name before dispatch.",
    image: "/work/corporate-team.webp",
    alt: "Two staff in matching purple polos with a small orange chest mark, standing at an office reception desk",
    products: ["t-shirts", "caps"],
  },
  {
    slug: "weekend-activation",
    title: "A weekend on the lawn",
    category: "events",
    outcome: "Parasols, tents and caps for a two-day activation",
    description:
      "Everything the public would see carried the same mark — shade, seating and staff — so a small activation read as a national brand from across the field.",
    image: "/work/event-activation.webp",
    alt: "An orange and white gazebo with branded parasols, chairs and a banner stand on a sunny lawn",
    products: ["parasols", "umbrellas", "caps", "reflector-jackets"],
  },
  {
    slug: "fleet-wrap",
    title: "Turning a fleet into a signboard",
    category: "signage",
    outcome: "Nine vans wrapped in eight working days",
    description:
      "Printed and applied in-house, one vehicle at a time so the sales team never lost a van for more than a day. Panel artwork was proofed on the actual door curve before printing.",
    image: "/products/vehicle-branding.webp",
    alt: "A white panel van wrapped with an orange and purple geometric design, parked on a Nairobi street",
    products: ["vehicle-branding", "street-poles"],
  },
  {
    slug: "junction-poles",
    title: "Three weeks on the busiest junction",
    category: "signage",
    outcome: "48 pole banners, installed in one night",
    description:
      "Banners produced, permits handled and the whole set installed overnight so traffic only ever saw the finished row. Removed and recycled at the end of the rental period.",
    image: "/products/street-poles.webp",
    alt: "Orange and purple banners mounted on street poles along a busy Nairobi road at golden hour",
    products: ["street-poles", "vehicle-branding"],
  },
  {
    slug: "dispatch-week",
    title: "Dispatch week",
    category: "production",
    outcome: "48,000 pieces counted, checked and boxed in five days",
    description:
      "Every run is counted and checked against the approved sample, then packed by size and colour. The box in the photo is a real habit: one label, one count, one signature.",
    image: "/work/production-packing.webp",
    alt: "Hands packing plain navy caps into a cardboard box beside a stack of white t-shirts",
    products: ["caps", "t-shirts", "hoodies"],
  },
];
