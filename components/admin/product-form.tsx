"use client";

import { useRef, useState } from "react";
import { createProductAction, updateProductAction } from "@/lib/products-actions";
import { uploadAdminImage } from "@/lib/admin-upload";

type ProductFormProps = {
  mode: "create" | "edit";
  id?: string;
  initial?: {
    slug: string;
    name: string;
    summary: string;
    detail: string;
    category: string;
    imageUrl: string | null;
    imageAlt: string | null;
    sortOrder: number;
    published: boolean;
  };
};

export default function ProductForm({ mode, id, initial }: ProductFormProps) {
  const formRef = useRef<HTMLFormElement>(null);
  const [imageUrl, setImageUrl] = useState(initial?.imageUrl ?? "");
  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState("");

  async function handleSubmit(formData: FormData) {
    formData.set("imageUrl", imageUrl);
    if (mode === "create") {
      await createProductAction(formData);
    } else if (id) {
      await updateProductAction(id, formData);
    }
  }

  async function handleImageChange(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (!file) return;
    setUploading(true);
    setUploadError("");
    try {
      const url = await uploadAdminImage(file);
      setImageUrl(url);
    } catch (error) {
      setUploadError(error instanceof Error ? error.message : "Upload failed.");
    } finally {
      setUploading(false);
      event.target.value = "";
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
          <span className="text-sm font-medium text-ink-600">Name</span>
          <input
            name="name"
            defaultValue={initial?.name ?? ""}
            required
            className="mt-1.5 w-full rounded-xl border border-line bg-surface px-4 py-3 text-sm text-ink-900 focus:border-brand-500 focus:outline-none"
          />
        </label>
      </div>

      <label className="block">
        <span className="text-sm font-medium text-ink-600">Category</span>
        <select
          name="category"
          defaultValue={initial?.category ?? "corporate"}
          className="mt-1.5 w-full rounded-xl border border-line bg-surface px-4 py-3 text-sm text-ink-900 focus:border-brand-500 focus:outline-none"
        >
          <option value="corporate">Corporate</option>
          <option value="safety">Safety</option>
          <option value="uniforms">Uniforms</option>
          <option value="political">Political</option>
          <option value="promotional">Promotional</option>
        </select>
      </label>

      <label className="block">
        <span className="text-sm font-medium text-ink-600">Summary</span>
        <textarea
          name="summary"
          defaultValue={initial?.summary ?? ""}
          required
          rows={2}
          className="mt-1.5 w-full rounded-xl border border-line bg-surface px-4 py-3 text-sm text-ink-900 focus:border-brand-500 focus:outline-none"
        />
      </label>

      <label className="block">
        <span className="text-sm font-medium text-ink-600">Detail</span>
        <textarea
          name="detail"
          defaultValue={initial?.detail ?? ""}
          required
          rows={5}
          className="mt-1.5 w-full rounded-xl border border-line bg-surface px-4 py-3 text-sm text-ink-900 focus:border-brand-500 focus:outline-none"
        />
      </label>

      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block">
          <span className="text-sm font-medium text-ink-600">Sort order</span>
          <input
            name="sortOrder"
            type="number"
            defaultValue={initial?.sortOrder ?? 0}
            className="mt-1.5 w-full rounded-xl border border-line bg-surface px-4 py-3 text-sm text-ink-900 focus:border-brand-500 focus:outline-none"
          />
        </label>
        <label className="flex items-center gap-2 pt-7">
          <input
            name="published"
            type="checkbox"
            defaultChecked={initial?.published ?? true}
            className="size-4"
          />
          <span className="text-sm font-medium text-ink-600">Published</span>
        </label>
      </div>

      <div className="space-y-2">
        <label className="block">
          <span className="text-sm font-medium text-ink-600">Image URL</span>
          <input
            name="imageUrl"
            value={imageUrl}
            onChange={(event) => setImageUrl(event.target.value)}
            placeholder="https://… or /products/example.webp"
            className="mt-1.5 w-full rounded-xl border border-line bg-surface px-4 py-3 text-sm text-ink-900 focus:border-brand-500 focus:outline-none"
          />
        </label>
        <label className="block">
          <span className="text-sm font-medium text-ink-600">Upload image</span>
          <input
            type="file"
            accept="image/*"
            onChange={handleImageChange}
            disabled={uploading}
            className="mt-1.5 w-full text-sm text-ink-600"
          />
        </label>
        {uploading ? (
          <p className="text-xs text-ink-600">Uploading image…</p>
        ) : null}
        {uploadError ? (
          <p className="text-xs text-red-600">{uploadError}</p>
        ) : null}
      </div>

      <label className="block">
        <span className="text-sm font-medium text-ink-600">Image alt text</span>
        <input
          name="imageAlt"
          defaultValue={initial?.imageAlt ?? ""}
          className="mt-1.5 w-full rounded-xl border border-line bg-surface px-4 py-3 text-sm text-ink-900 focus:border-brand-500 focus:outline-none"
        />
      </label>

      <button
        type="submit"
        className="rounded-full bg-accent-500 px-6 py-2.5 text-sm font-semibold text-brand-950 transition-colors hover:bg-accent-400"
      >
        {mode === "create" ? "Create product" : "Save changes"}
      </button>
    </form>
  );
}