/**
 * The two audiences the company serves, typed explicitly.
 *
 * DAY 2 LESSON — union types:
 * `audience` can only ever be `"corporate"` or `"political"`. If someone
 * writes `audience: "retail"` by mistake, TypeScript refuses to compile.
 * A plain `string` would silently accept any typo.
 */

export type Audience = "corporate" | "political";

export type Service = {
  id: string;
  title: string;
  description: string;
  items: string[];
  audience: Audience;
};

export const services: Service[] = [
  {
    id: "corporate-branding",
    title: "Corporate branding",
    description:
      "Uniforms, staff apparel and branded gifts that make banks, SACCOs and companies look consistent everywhere they show up.",
    items: ["Staff uniforms", "Corporate gifts", "Event giveaways"],
    audience: "corporate",
  },
  {
    id: "political-campaigns",
    title: "Political campaigns",
    description:
      "High-volume, fast-turnaround merchandise for campaign teams — from caps and T-shirts to vehicle wraps and street poles.",
    items: ["Campaign apparel", "Vehicle branding", "Street pole banners"],
    audience: "political",
  },
];

/**
 * DAY 2 LESSON — type narrowing with a type guard.
 *
 * `find()` returns `Service | undefined` because the id might not exist.
 * This helper makes that explicit in the return type: callers *must* handle
 * the `undefined` case. `Array.find` + a typed return is the standard way
 * to look something up by id safely.
 *
 * @example
 * const service = getServiceById("corporate-branding");
 * if (service === undefined) { ... } // TypeScript forces this check
 */
export function getServiceById(id: string): Service | undefined {
  return services.find((service) => service.id === id);
}

/**
 * Narrow the list to one audience, e.g. for a future /services page that
 * shows corporate and political sections separately.
 *
 * DAY 2 LESSON — `filter` returns the same array type it was called on, so
 * this is `Service[]` with a tighter runtime guarantee.
 */
export function servicesByAudience(audience: Audience): Service[] {
  return services.filter((service) => service.audience === audience);
}
