/**
 * Company information used across the site (header, footer, contact section).
 *
 * DAY 2 LESSON — `as const`:
 * `as const` tells TypeScript: "treat these values as their literal types,
 * not widened ones". Without it, `name` would be just `string`, and
 * `phones` would be `string[]` — TypeScript would happily let you reassign
 * them. With `as const`, `name` is the literal type `"One Stop Garments"`
 * and `phones` is a readonly tuple, so accidental edits become compile
 * errors. It also makes the *whole object* readonly, like a frozen config.
 */

export const site = {
  name: "One Stop Garments",
  tagline:
    "Corporate, political and promotional branding — printed and delivered from Nairobi.",
  /** Phone numbers as displayed. `as const` infers a readonly tuple of literals. */
  phones: ["+254 712 802566", "+254 718 341437", "+254 731 772 399"] as const,
  addressLines: [
    "2nd Floor, New Meloniah Building",
    "Junction of Kilome Rd & Keekorok Road",
    "Nairobi, Kenya",
  ] as const,
  hours: "Monday to Saturday, 8:00am – 6:00pm",
  /**
   * Workshop location for the map in the contact section.
   * `lat`/`lng` pin the Meloniah building on Keekorok/Kilome Road.
   * The three URLs are built from those coordinates so the pin is always
   * the same place — search links would re-interpret the address text.
   */
  location: {
    lat: -1.2808,
    lng: 36.8234,
    mapsUrl:
      "https://www.google.com/maps/search/?api=1&query=-1.2808,36.8234",
    directionsUrl:
      "https://www.google.com/maps/dir/?api=1&destination=-1.2808,36.8234",
    embedUrl:
      "https://www.google.com/maps?q=-1.2808,36.8234&z=17&hl=en&output=embed",
  },
  /** Logo image served from /public. */
  logo: "/one-stop-logo.png",
  minimumRun: 1000,
} as const;

/**
 * DAY 2 LESSON — a `type` for the site object.
 * `typeof site` means "whatever shape `site` has". When you add a field to
 * `site`, the type updates automatically — no duplicate definition to keep
 * in sync. This is one of the most useful TypeScript tricks there is.
 */
export type Site = typeof site;
