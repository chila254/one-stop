import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getBlogPostBySlug } from "@/lib/blog";

export const instant = false;

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = await getBlogPostBySlug(slug);
  if (!post) return {};
  return {
    title: `${post.title} | One Stop Garments`,
    description: post.excerpt,
    alternates: { canonical: `/blog/${post.slug}` },
  };
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = await getBlogPostBySlug(slug);
  if (!post) notFound();

  return (
    <article className="bg-surface">
      <div className="mx-auto max-w-3xl px-5 py-16 sm:px-6 sm:py-20">
        <p className="font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-accent-600">
          {post.publishedAt ? new Date(post.publishedAt).toLocaleDateString() : ""}
        </p>
        <h1 className="mt-3 text-[clamp(1.9rem,4vw,3rem)] font-light leading-[1.05] tracking-tight text-heading">
          {post.title}
        </h1>
        {post.coverUrl ? (
          <div className="mt-8 overflow-hidden rounded-3xl border border-line bg-card">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={post.coverUrl}
              alt={post.coverAlt ?? post.title}
              className="aspect-[16/9] w-full object-cover"
            />
          </div>
        ) : null}
        <div className="mt-8 whitespace-pre-line text-base leading-relaxed text-ink-700">
          {post.body}
        </div>
      </div>
    </article>
  );
}