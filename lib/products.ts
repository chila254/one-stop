import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import { getPrisma } from "@/lib/prisma";
import { products as staticProducts, type Product } from "@/data/products";

export const PRODUCTS_CACHE_TAG = "products";

function mapProduct(row: {
  id: string;
  slug: string;
  name: string;
  summary: string;
  detail: string;
  category: string;
  imageUrl: string | null;
  imageAlt: string | null;
  sortOrder: number;
  published: boolean;
}): Product {
  return {
    id: row.slug,
    name: row.name,
    summary: row.summary,
    detail: row.detail,
    category: row.category as Product["category"],
    imageUrl: row.imageUrl ?? undefined,
    imageAlt: row.imageAlt ?? undefined,
  };
}

export async function getProducts(): Promise<Product[]> {
  "use cache";
  cacheTag(PRODUCTS_CACHE_TAG);
  cacheLife("minutes");

  try {
    const prisma = getPrisma();
    const rows = await prisma.product.findMany({
      where: { published: true },
      orderBy: [{ sortOrder: "asc" }, { name: "asc" }],
    });
    if (rows.length === 0) return staticProducts;
    return rows.map(mapProduct);
  } catch (error) {
    console.error("Could not load products:", error);
    return staticProducts;
  }
}

export async function getAllProductsAdmin(): Promise<
  Array<Product & { dbId: string; sortOrder: number; published: boolean }>
> {
  const prisma = getPrisma();
  const rows = await prisma.product.findMany({
    orderBy: [{ sortOrder: "asc" }, { name: "asc" }],
  });
  return rows.map((row) => ({
    ...mapProduct(row),
    dbId: row.id,
    sortOrder: row.sortOrder,
    published: row.published,
  }));
}

export async function getProductBySlug(slug: string): Promise<Product | null> {
  "use cache";
  cacheTag(PRODUCTS_CACHE_TAG);
  cacheLife("minutes");

  try {
    const prisma = getPrisma();
    const row = await prisma.product.findUnique({ where: { slug } });
    if (row) {
      if (!row.published) return null;
      return mapProduct(row);
    }
  } catch (error) {
    console.error("Could not load product:", error);
  }
  return staticProducts.find((p) => p.id === slug) ?? null;
}

export async function getAdminProduct(id: string) {
  const prisma = getPrisma();
  return prisma.product.findUnique({ where: { id } });
}