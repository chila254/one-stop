import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import { getPrisma } from "@/lib/prisma";

export const BLOG_CACHE_TAG = "blog";

export type BlogPostView = {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  body: string;
  coverUrl: string | null;
  coverAlt: string | null;
  published: boolean;
  publishedAt: Date | null;
  createdAt: Date;
  updatedAt: Date;
};

function mapPost(row: {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  body: string;
  coverUrl: string | null;
  coverAlt: string | null;
  published: boolean;
  publishedAt: Date | null;
  createdAt: Date;
  updatedAt: Date;
}): BlogPostView {
  return {
    id: row.id,
    slug: row.slug,
    title: row.title,
    excerpt: row.excerpt,
    body: row.body,
    coverUrl: row.coverUrl,
    coverAlt: row.coverAlt,
    published: row.published,
    publishedAt: row.publishedAt,
    createdAt: row.createdAt,
    updatedAt: row.updatedAt,
  };
}

export async function getBlogPosts(): Promise<BlogPostView[]> {
  "use cache";
  cacheTag(BLOG_CACHE_TAG);
  cacheLife("minutes");

  try {
    const prisma = getPrisma();
    const rows = await prisma.blogPost.findMany({
      where: {
        published: true,
        OR: [{ publishedAt: null }, { publishedAt: { lte: new Date() } }],
      },
      orderBy: [{ publishedAt: "desc" }, { createdAt: "desc" }],
    });
    return rows.map(mapPost);
  } catch (error) {
    console.error("Could not load blog posts:", error);
    return [];
  }
}

export async function getBlogPostBySlug(slug: string): Promise<BlogPostView | null> {
  "use cache";
  cacheTag(BLOG_CACHE_TAG);
  cacheLife("minutes");

  try {
    const prisma = getPrisma();
    const row = await prisma.blogPost.findUnique({ where: { slug } });
    if (!row) return null;
    if (!row.published) return null;
    if (row.publishedAt && row.publishedAt > new Date()) return null;
    return mapPost(row);
  } catch (error) {
    console.error("Could not load blog post:", error);
    return null;
  }
}

export async function getAllBlogPostsAdmin(): Promise<BlogPostView[]> {
  const prisma = getPrisma();
  const rows = await prisma.blogPost.findMany({
    orderBy: [{ createdAt: "desc" }],
  });
  return rows.map(mapPost);
}

export async function getAdminBlogPost(id: string): Promise<BlogPostView | null> {
  const prisma = getPrisma();
  const row = await prisma.blogPost.findUnique({ where: { id } });
  return row ? mapPost(row) : null;
}