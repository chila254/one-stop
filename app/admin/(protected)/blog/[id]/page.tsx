import { notFound } from "next/navigation";
import BlogForm from "@/components/admin/blog-form";
import { getAdminBlogPost } from "@/lib/blog";

export const instant = false;

type Props = { params: Promise<{ id: string }> };

export default async function EditBlogPostPage({ params }: Props) {
  const { id } = await params;
  const post = await getAdminBlogPost(id);
  if (!post) notFound();

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-light tracking-tight text-heading">Edit blog post</h1>
      <BlogForm
        mode="edit"
        id={post.id}
        initial={{
          slug: post.slug,
          title: post.title,
          excerpt: post.excerpt,
          body: post.body,
          coverUrl: post.coverUrl,
          coverAlt: post.coverAlt,
          published: post.published,
          publishedAt: post.publishedAt,
        }}
      />
    </div>
  );
}