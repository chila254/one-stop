"use client";

import { deleteBlogPostAction } from "@/lib/blog-actions";

export default function DeleteBlogPostButton({
  id,
  title,
}: {
  id: string;
  title: string;
}) {
  async function handleDelete() {
    if (!confirm(`Delete "${title}"?`)) return;
    const formData = new FormData();
    formData.set("id", id);
    await deleteBlogPostAction(id);
  }

  return (
    <button
      type="button"
      onClick={handleDelete}
      className="rounded-full border border-line px-4 py-1.5 text-xs font-semibold text-red-600 transition-colors hover:border-red-500"
    >
      Delete
    </button>
  );
}