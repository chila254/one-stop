/*
  The site's canonical origin, used for metadata, the sitemap and schema.

  Set NEXT_PUBLIC_SITE_URL when the domain is live (for example in the
  hosting dashboard). Until then the fallback keeps builds valid.
*/
export const baseUrl =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://onestopgarments.co.ke";
