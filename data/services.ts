/**
 * The four garment collections the company serves.
 *
 * `audience` can only ever be one of the four collection ids. If someone
 * writes a typo, TypeScript refuses to compile.
 */

export type Audience = "corporate" | "safety" | "uniforms" | "political";

export type Service = {
  id: string;
  title: string;
  description: string;
  items: string[];
  audience: Audience;
  /** Card photo on the home page. */
  image: string;
  imageAlt: string;
  /** Second photo that crossfades in on hover. */
  imageHover: string;
  imageHoverAlt: string;
  /** Colour grouping for the collection card and its index badge. */
  tone: "purple" | "green" | "orange" | "mixed";
};

export const services: Service[] = [
  {
    id: "corporate",
    title: "Corporate",
    description:
      "Tailored shirts, blouses, suits, dresses, skirts and jackets that keep an office team looking consistent on every floor and in every branch.",
    items: ["Corporate shirts & blouses", "Corporate suits", "Corporate dresses & skirts", "Jackets"],
    audience: "corporate",
    image: "/images/corporate-office.jpg",
    imageAlt: "Two staff in matching tailored office wear at a reception desk",
    imageHover: "/products/corporate-suits.webp",
    imageHoverAlt: "Two matching corporate suits hanging in a studio",
    tone: "purple",
  },
  {
    id: "safety",
    title: "Safety",
    description:
      "Hard-wearing workwear for field, workshop and site crews — built for daily washing and long shifts.",
    items: ["Reflector jackets", "Overalls", "Dust coats", "Rain coats"],
    audience: "safety",
    image: "/products/reflector-jackets.webp",
    imageAlt: "A high-visibility yellow reflector jacket with silver strips",
    imageHover: "/products/overalls.webp",
    imageHoverAlt: "Cotton overalls in a workshop colour",
    tone: "green",
  },
  {
    id: "uniforms",
    title: "Uniforms",
    description:
      "Complete uniform programmes for clinics, schools, hotels and airlines, packed by size and by person.",
    items: ["Scrubs", "School uniforms", "Hotel uniforms", "Cabin crew uniforms"],
    audience: "uniforms",
    image: "/products/hotel-uniforms.webp",
    imageAlt: "A tailored hotel waistcoat and trousers with a white shirt",
    imageHover: "/products/scrubs.webp",
    imageHoverAlt: "Scrub tops and trousers in a clean clinical colour",
    tone: "orange",
  },
  {
    id: "political",
    title: "Political",
    description:
      "Fast, high-volume campaign fabric items — caps, T-shirts, lesos, bandanas, head wraps and light tote bags for rallies and outreach.",
    items: [
      "Polyester caps",
      "Polyester T-shirts",
      "Lesos",
      "Bandanas",
      "Head wraps",
      "Tote bags (light material)",
    ],
    audience: "political",
    image: "/images/campaign-rally.jpg",
    imageAlt: "A crowd in matching printed campaign T-shirts at a rally",
    imageHover: "/products/polyester-caps.webp",
    imageHoverAlt: "Polyester campaign caps lined up in a studio",
    tone: "mixed",
  },
];

/** Look one collection up by its id. */
export function getServiceById(id: string): Service | undefined {
  return services.find((service) => service.id === id);
}

/** Narrow the list to one audience. */
export function servicesByAudience(audience: Audience): Service[] {
  return services.filter((service) => service.audience === audience);
}
