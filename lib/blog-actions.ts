"use server";

import { revalidatePath } from "next/cache";
import { updateTag } from "next/cache";
import { redirect } from "next/navigation";
import { requireAdmin } from "@/lib/auth";
import { getPrisma } from "@/lib/prisma";
import { BLOG_CACHE_TAG } from "@/lib/blog";

function parsePublished(value: FormDataEntryValue | null): boolean {
  return value === "on" || value === "true" || value === "1";
}

function text(formData: FormData, key: string): string {
  const value = formData.get(key);
  return typeof value === "string" ? value.trim() : "";
}

function refreshBlog() {
  updateTag(BLOG_CACHE_TAG);
  revalidatePath("/admin");
  revalidatePath("/admin/blog");
  revalidatePath("/blog");
}

export async function createBlogPostAction(formData: FormData) {
  await requireAdmin();
  const slug = text(formData, "slug");
  const title = text(formData, "title");
  const excerpt = text(formData, "excerpt");
  const body = text(formData, "body");
  const coverUrl = text(formData, "coverUrl");
  const coverAlt = text(formData, "coverAlt");
  const published = parsePublished(formData.get("published"));
  const publishedAtInput = text(formData, "publishedAt");

  if (!slug || !title || !excerpt || !body) throw new Error("Missing fields.");

  const publishedAt = published
    ? publishedAtInput
      ? new Date(publishedAtInput)
      : new Date()
    : null;

  const prisma = getPrisma();
  await prisma.blogPost.create({
    data: {
      slug,
      title,
      excerpt,
      body,
      coverUrl: coverUrl || null,
      coverAlt: coverAlt || null,
      published,
      publishedAt,
    },
  });
  refreshBlog();
  redirect("/admin/blog");
}

export async function updateBlogPostAction(id: string, formData: FormData) {
  await requireAdmin();
  const slug = text(formData, "slug");
  const title = text(formData, "title");
  const excerpt = text(formData, "excerpt");
  const body = text(formData, "body");
  const coverUrl = text(formData, "coverUrl");
  const coverAlt = text(formData, "coverAlt");
  const published = parsePublished(formData.get("published"));
  const publishedAtInput = text(formData, "publishedAt");

  if (!slug || !title || !excerpt || !body) throw new Error("Missing fields.");

  const prisma = getPrisma();
  const existing = await prisma.blogPost.findUnique({ where: { id } });
  const publishedAt = published
    ? publishedAtInput
      ? new Date(publishedAtInput)
      : (existing?.publishedAt ?? new Date())
    : null;

  await prisma.blogPost.update({
    where: { id },
    data: {
      slug,
      title,
      excerpt,
      body,
      coverUrl: coverUrl || null,
      coverAlt: coverAlt || null,
      published,
      publishedAt,
    },
  });
  refreshBlog();
  revalidatePath(`/blog/${slug}`);
  redirect("/admin/blog");
}

export async function deleteBlogPostAction(id: string) {
  await requireAdmin();
  const prisma = getPrisma();
  await prisma.blogPost.delete({ where: { id } });
  refreshBlog();
}

export async function toggleBlogPostPublishedAction(id: string, published: boolean) {
  await requireAdmin();
  const prisma = getPrisma();
  const existing = await prisma.blogPost.findUnique({ where: { id } });
  await prisma.blogPost.update({
    where: { id },
    data: {
      published,
      publishedAt: published ? (existing?.publishedAt ?? new Date()) : null,
    },
  });
  refreshBlog();
}