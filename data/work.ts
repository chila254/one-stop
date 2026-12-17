/**
 * Selected work shown on /work.
 *
 * Every entry names the product lines used, so the gallery is also a route
 * into the catalogue — someone who likes a photo can price the same mix.
 * The photography is conceptual until the company's own job photos arrive.
 */

export type WorkCategory = "corporate" | "safety" | "uniforms" | "political" | "production";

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
  corporate: "Corporate",
  safety: "Safety",
  uniforms: "Uniforms",
  political: "Political",
  production: "Production",
};

export const work: WorkItem[] = [
  {
    slug: "rally-day-caps",
    title: "Rally day, in matching caps",
    category: "political",
    outcome: "12,000 caps and tees, delivered three days early",
    description:
      "A county-wide launch needed one look across the whole crowd. We printed polyester caps, T-shirts and bandanas to a single colour reference and packed them by county so distribution on the day took minutes.",
    image: "/work/campaign-crowd.webp",
    alt: "A large crowd seen from behind wearing matching orange and navy caps and plain white T-shirts",
    products: ["polyester-caps", "polyester-tshirts", "bandanas"],
  },
  {
    slug: "onboarding-kit",
    title: "A welcome kit for new branches",
    category: "corporate",
    outcome: "A four-piece kit, packed flat for courier",
    description:
      "Maasai fleece, cap, tote bag and head wrap in one kit — packed flat, labelled by branch, and restocked every quarter as the network grew.",
    image: "/work/corporate-onboarding.webp",
    alt: "A fictional Kenyan office worker in a tailored white corporate shirt holding a folded Maasai-pattern fleece blanket",
    products: ["maasai-fleece", "polyester-caps", "tote-bags", "head-wraps"],
  },
  {
    slug: "branch-uniforms",
    title: "Front-of-house, one uniform",
    category: "corporate",
    outcome: "Shirts for 40 branches, sized and sealed per person",
    description:
      "A retail group wanted every branch to look identical without holding stock at each site. Each shirt and blouse was made, sized, bagged and labelled with a name before dispatch.",
    image: "/work/corporate-team.webp",
    alt: "Two staff in matching purple shirts with a small orange chest mark, standing at an office reception desk",
    products: ["corporate-shirts-blouses", "jackets"],
  },
  {
    slug: "site-crew-safety",
    title: "Site crew, seen from a distance",
    category: "safety",
    outcome: "Reflector jackets and overalls for a county road crew",
    description:
      "A road maintenance crew needed one kit that worked in the sun and stayed visible at dusk. Reflector jackets went over every crew member, with overalls and dust coats for the workshop team.",
    image: "/products/reflector-jackets.webp",
    alt: "A high-visibility yellow reflector jacket with silver strips and a navy chevron emblem",
    products: ["reflector-jackets", "overalls", "dust-coats"],
  },
  {
    slug: "hotel-opening",
    title: "Opening week, every department",
    category: "uniforms",
    outcome: "Front desk, kitchen and housekeeping in one look",
    description:
      "A new hotel needed every department ready for opening day. We supplied tailored waistcoats, shirts, dresses and housekeeping sets in the same fabric range, sealed by department.",
    image: "/products/hotel-uniforms.webp",
    alt: "A tailored hotel waistcoat over a white shirt with black trousers",
    products: ["hotel-uniforms", "corporate-shirts-blouses", "corporate-dresses-skirts"],
  },
  {
    slug: "dispatch-week",
    title: "Dispatch week",
    category: "production",
    outcome: "48,000 pieces counted, checked and boxed in five days",
    description:
      "Every run is counted and checked against the approved sample, then packed by size and colour. The box in the photo is a real habit: one label, one count, one signature.",
    image: "/work/production-packing.webp",
    alt: "Hands packing plain navy caps into a cardboard box beside a stack of white T-shirts",
    products: ["polyester-caps", "polyester-tshirts", "tote-bags"],
  },
];
