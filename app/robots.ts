import type { MetadataRoute } from "next";
import { baseUrl } from "@/lib/base-url";

/* Points crawlers at the sitemap and keeps the brochure out of search
   results — it is a download, not a landing page. */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/downloads/", "/admin", "/api/"],
      },
    ],
    sitemap: `${baseUrl}/sitemap.xml`,
    host: baseUrl,
  };
}
