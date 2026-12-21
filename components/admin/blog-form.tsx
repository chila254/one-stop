"use client";

import { useRef } from "react";
import { createBlogPostAction, updateBlogPostAction } from "@/lib/blog-actions";

type BlogFormProps = {
  mode: "create" | "edit";
  id?: string;
  initial?: {
    slug: string;
    title: string;
    excerpt: string;
    body: string;
    coverUrl: string | null;
    coverAlt: string | null;
    published: boolean;
  };
};

export default function BlogForm({ mode, id, initial }: BlogFormProps) {
  const formRef = useRef<HTMLFormElement>(null);

  async function handleSubmit(formData: FormData) {
    if (mode === "create") {
      await createBlogPostAction(formData);
    } else if (id) {
      await updateBlogPostAction(id, formData);
    }
  }

  return (
    <form ref={formRef} action={handleSubmit} className="space-y-5">
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block">
          <span className="text-sm font-medium text-ink-600">Slug (URL id)</span>
          <input
            name="slug"
            defaultValue={initial?.slug ?? ""}
            required
            className="mt-1.5 w-full rounded-xl border border-line bg-surface px-4 py-3 text-sm text-ink-900 focus:border-brand-500 focus:outline-none"
          />
        </label>
        <label className="block">
          <span className="text-sm font-medium text-ink-600">Title</span>
          <input
            name="title"
            defaultValue={initial?.title ?? ""}
            required
            className="mt-1.5 w-full rounded-xl border border-line bg-surface px-4 py-3 text-sm text-ink-900 focus:border-brand-500 focus:outline-none"
          />
        </label>
      </div>

      <label className="block">
        <span className="text-sm font-medium text-ink-600">Excerpt</span>
        <textarea
          name="excerpt"
          defaultValue={initial?.excerpt ?? ""}
          required
          rows={2}
          className="mt-1.5 w-full rounded-xl border border-line bg-surface px-4 py-3 text-sm text-ink-900 focus:border-brand-500 focus:outline-none"
        />
      </label>

      <label className="block">
        <span className="text-sm font-medium text-ink-600">Body</span>
        <textarea
          name="body"
          defaultValue={initial?.body ?? ""}
          required
          rows={10}
          className="mt-1.5 w-full rounded-xl border border-line bg-surface px-4 py-3 text-sm text-ink-900 focus:border-brand-500 focus:outline-none"
        />
      </label>

      <label className="block">
        <span className="text-sm font-medium text-ink-600">Cover image URL</span>
        <input
          name="coverUrl"
          defaultValue={initial?.coverUrl ?? ""}
          placeholder="https://… or /images/example.webp"
          className="mt-1.5 w-full rounded-xl border border-line bg-surface px-4 py-3 text-sm text-ink-900 focus:border-brand-500 focus:outline-none"
        />
      </label>

      <label className="block">
        <span className="text-sm font-medium text-ink-600">Cover image alt text</span>
        <input
          name="coverAlt"
          defaultValue={initial?.coverAlt ?? ""}
          className="mt-1.5 w-full rounded-xl border border-line bg-surface px-4 py-3 text-sm text-ink-900 focus:border-brand-500 focus:outline-none"
        />
      </label>

      <label className="flex items-center gap-2">
        <input
          name="published"
          type="checkbox"
          defaultChecked={initial?.published ?? false}
          className="size-4"
        />
        <span className="text-sm font-medium text-ink-600">Published</span>
      </label>

      <button
        type="submit"
        className="rounded-full bg-accent-500 px-6 py-2.5 text-sm font-semibold text-brand-950 transition-colors hover:bg-accent-400"
      >
        {mode === "create" ? "Create post" : "Save changes"}
      </button>
    </form>
  );
}