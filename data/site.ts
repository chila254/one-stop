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
    "Corporate, safety, uniform and political apparel — made and printed in Nairobi.",
  /** One Airtel line for calls and WhatsApp. */
  phones: ["+254 731 772 399"] as const,
  addressLines: [
    "2nd Floor, New Meloniah Building",
    "Junction of Kilome Rd & Keekorok Road",
    "Nairobi, Kenya",
  ] as const,
  hours: "Monday to Saturday, 8:00am – 6:00pm",
  /**
   * Workshop location for the map in the contact section.
   * `lat`/`lng` pin the New Meloniah Building on Keekorok/Kilome Road
   * (verified against the building's Google Maps listing).
   * The three URLs are built from those coordinates so the pin is always
   * the same place — search links would re-interpret the address text.
   */
  location: {
    placeName: "New Meloniah Building",
    lat: -1.2808014,
    lng: 36.8234361,
    mapsUrl:
      "https://www.google.com/maps/search/?api=1&query=-1.2808014,36.8234361",
    directionsUrl:
      "https://www.google.com/maps/dir/?api=1&destination=-1.2808014,36.8234361",
    embedUrl:
      "https://www.google.com/maps?q=-1.2808014,36.8234361&z=17&hl=en&output=embed",
  },
  /** Campaign profile brochure (PDF) served from /public/downloads. */
  campaignProfile: "/downloads/onestop-campaign-profile.pdf",
  /** Logo image served from /public. */
  logo: "/one-stop-logo.png",
} as const;

/**
 * DAY 2 LESSON — a `type` for the site object.
 * `typeof site` means "whatever shape `site` has". When you add a field to
 * `site`, the type updates automatically — no duplicate definition to keep
 * in sync. This is one of the most useful TypeScript tricks there is.
 */
export type Site = typeof site;
