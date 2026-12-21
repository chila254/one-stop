import type { Metadata } from "next";
import Link from "next/link";
import { getBlogPosts } from "@/lib/blog";

export const metadata: Metadata = {
  title: "Blog | One Stop Garments",
  description: "News and updates from One Stop Garments.",
  alternates: { canonical: "/blog" },
};

export default async function BlogPage() {
  const posts = await getBlogPosts();

  return (
    <section className="bg-surface">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-6 sm:py-20">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-600">
          Blog
        </p>
        <h1 className="mt-3 text-[clamp(1.9rem,4vw,3rem)] font-light leading-[1.05] tracking-tight text-heading">
          News and{" "}
          <em className="font-serif italic text-accent-500">updates.</em>
        </h1>
        <p className="mt-4 max-w-xl text-sm leading-relaxed text-ink-600">
          Stories from the workshop, new products and company news.
        </p>

        {posts.length === 0 ? (
          <div className="mt-10 rounded-3xl border border-dashed border-line bg-card p-8 text-center">
            <p className="text-base font-semibold text-heading">No posts yet.</p>
            <p className="mt-2 text-sm text-ink-600">
              Check back soon for news and updates.
            </p>
          </div>
        ) : (
          <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {posts.map((post) => (
              <li key={post.id} className="overflow-hidden rounded-2xl border border-line bg-card">
                {post.coverUrl ? (
                  <div className="border-b border-line bg-surface">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={post.coverUrl}
                      alt={post.coverAlt ?? post.title}
                      className="aspect-[16/10] w-full object-cover"
                    />
                  </div>
                ) : null}
                <div className="p-6">
                  <p className="font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-accent-600">
                    {post.publishedAt
                      ? new Date(post.publishedAt).toLocaleDateString()
                      : ""}
                  </p>
                  <h2 className="mt-2 text-lg font-semibold tracking-tight text-heading">
                    <Link href={`/blog/${post.slug}`} className="hover:text-brand-700">
                      {post.title}
                    </Link>
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-ink-600">
                    {post.excerpt}
                  </p>
                  <Link
                    href={`/blog/${post.slug}`}
                    className="mt-4 inline-block text-sm font-semibold text-brand-700 underline decoration-accent-500 underline-offset-4 hover:text-heading"
                  >
                    Read more →
                  </Link>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}