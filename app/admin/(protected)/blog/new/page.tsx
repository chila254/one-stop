import BlogForm from "@/components/admin/blog-form";

export const instant = false;

export default function NewBlogPostPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-light tracking-tight text-heading">New blog post</h1>
      <BlogForm mode="create" />
    </div>
  );
}