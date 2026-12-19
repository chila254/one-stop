import type { MetadataRoute } from "next";
import { cacheLife } from "next/cache";
import { products } from "@/data/products";
import { baseUrl } from "@/lib/base-url";

/*
  Every page, generated from the same data the pages use — add a product to
  data/products.ts and its URL appears here automatically.

  With Cache Components on, a sitemap that touches the clock is rebuilt on
  every request unless it is cached. `cacheLife("max")` keeps it static and
  refreshes it in the background every 30 days.
*/
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  "use cache";
  cacheLife("max");

  const lastModified = new Date();

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${baseUrl}/`, lastModified, changeFrequency: "monthly", priority: 1 },
    {
      url: `${baseUrl}/products`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/campaign`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/work`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/careers`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.6,
    },
    {
      url: `${baseUrl}/quote`,
      lastModified,
      changeFrequency: "yearly",
      priority: 0.7,
    },
  ];

  const productRoutes: MetadataRoute.Sitemap = products.map((product) => ({
    url: `${baseUrl}/products/${product.id}`,
    lastModified,
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  return [...staticRoutes, ...productRoutes];
}
