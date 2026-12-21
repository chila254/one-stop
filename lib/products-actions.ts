"use server";

import { revalidatePath } from "next/cache";
import { updateTag } from "next/cache";
import { redirect } from "next/navigation";
import { requireAdmin } from "@/lib/auth";
import { getPrisma } from "@/lib/prisma";
import { PRODUCTS_CACHE_TAG } from "@/lib/products";

const categories = ["corporate", "safety", "uniforms", "political", "promotional"] as const;

function parsePublished(value: FormDataEntryValue | null): boolean {
  return value === "on" || value === "true" || value === "1";
}

export async function createProductAction(formData: FormData) {
  await requireAdmin();
  const slug = String(formData.get("slug") ?? "").trim();
  const name = String(formData.get("name") ?? "").trim();
  const summary = String(formData.get("summary") ?? "").trim();
  const detail = String(formData.get("detail") ?? "").trim();
  const category = String(formData.get("category") ?? "").trim();
  const imageUrl = String(formData.get("imageUrl") ?? "").trim();
  const imageAlt = String(formData.get("imageAlt") ?? "").trim();
  const sortOrder = Number(formData.get("sortOrder") ?? 0);
  const published = parsePublished(formData.get("published"));

  if (!slug || !name || !summary || !detail) throw new Error("Missing fields.");
  if (!categories.includes(category as (typeof categories)[number])) throw new Error("Bad category.");
  if (!Number.isFinite(sortOrder)) throw new Error("Bad sort order.");

  const prisma = getPrisma();
  await prisma.product.create({
    data: {
      slug,
      name,
      summary,
      detail,
      category: category as (typeof categories)[number],
      imageUrl: imageUrl || null,
      imageAlt: imageAlt || null,
      sortOrder: Math.trunc(sortOrder),
      published,
    },
  });
  updateTag(PRODUCTS_CACHE_TAG);
  revalidatePath("/admin");
  revalidatePath("/admin/products");
  revalidatePath("/products");
  redirect("/admin/products");
}

export async function updateProductAction(id: string, formData: FormData) {
  await requireAdmin();
  const slug = String(formData.get("slug") ?? "").trim();
  const name = String(formData.get("name") ?? "").trim();
  const summary = String(formData.get("summary") ?? "").trim();
  const detail = String(formData.get("detail") ?? "").trim();
  const category = String(formData.get("category") ?? "").trim();
  const imageUrl = String(formData.get("imageUrl") ?? "").trim();
  const imageAlt = String(formData.get("imageAlt") ?? "").trim();
  const sortOrder = Number(formData.get("sortOrder") ?? 0);
  const published = parsePublished(formData.get("published"));

  if (!slug || !name || !summary || !detail) throw new Error("Missing fields.");
  if (!categories.includes(category as (typeof categories)[number])) throw new Error("Bad category.");
  if (!Number.isFinite(sortOrder)) throw new Error("Bad sort order.");

  const prisma = getPrisma();
  await prisma.product.update({
    where: { id },
    data: {
      slug,
      name,
      summary,
      detail,
      category: category as (typeof categories)[number],
      imageUrl: imageUrl || null,
      imageAlt: imageAlt || null,
      sortOrder: Math.trunc(sortOrder),
      published,
    },
  });
  updateTag(PRODUCTS_CACHE_TAG);
  revalidatePath("/admin");
  revalidatePath("/admin/products");
  revalidatePath("/products");
  redirect("/admin/products");
}

export async function deleteProductAction(id: string) {
  await requireAdmin();
  const prisma = getPrisma();
  await prisma.product.delete({ where: { id } });
  updateTag(PRODUCTS_CACHE_TAG);
  revalidatePath("/admin");
  revalidatePath("/admin/products");
  revalidatePath("/products");
}

export async function toggleProductPublishedAction(id: string, published: boolean) {
  await requireAdmin();
  const prisma = getPrisma();
  await prisma.product.update({ where: { id }, data: { published } });
  updateTag(PRODUCTS_CACHE_TAG);
  revalidatePath("/admin/products");
  revalidatePath("/products");
}