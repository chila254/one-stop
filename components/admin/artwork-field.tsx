"use client";

import { useRef, useState } from "react";
import { uploadCareerArtwork } from "@/lib/careers-upload";

type Props = {
  name?: string;
  defaultValue?: string | null;
  label?: string;
  hint?: string;
};

/*
  Image field for admin forms. The admin can upload a file straight to Vercel
  Blob, or paste an existing image link. The value is submitted as a normal
  text input named `name`.
*/
export default function ArtworkField({
  name = "artworkUrl",
  defaultValue = "",
  label = "Artwork",
  hint = "PNG, JPG or WebP up to 8 MB. You can also paste an image link.",
}: Props) {
  const [url, setUrl] = useState(defaultValue ?? "");
  const [uploading, setUploading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState("");
  const fileRef = useRef<HTMLInputElement>(null);

  async function handleFile(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (!file) return;

    setError("");
    setUploading(true);
    setProgress(0);
    try {
      const uploaded = await uploadCareerArtwork(file, (percent) =>
        setProgress(percent),
      );
      setUrl(uploaded);
    } catch (uploadError) {
      setError(
        uploadError instanceof Error
          ? uploadError.message
          : "The upload failed. Try again.",
      );
    } finally {
      setUploading(false);
      if (fileRef.current) {
        fileRef.current.value = "";
      }
    }
  }

  return (
    <div>
      <label
        htmlFor={`${name}-url`}
        className="block text-xs font-semibold uppercase tracking-[0.14em] text-ink-600"
      >
        {label}
      </label>
      <p className="mt-1 text-xs text-ink-600/80">{hint}</p>

      <div className="mt-2 flex flex-col gap-3 sm:flex-row sm:items-center">
        <input
          ref={fileRef}
          id={`${name}-file`}
          type="file"
          accept="image/png,image/jpeg,image/webp"
          onChange={handleFile}
          disabled={uploading}
          className="block w-full text-sm text-ink-600 file:mr-3 file:rounded-full file:border-0 file:bg-brand-900 file:px-4 file:py-2 file:text-xs file:font-semibold file:text-white hover:file:bg-brand-700 disabled:opacity-60 sm:w-auto"
        />
        {uploading ? (
          <span className="text-xs font-medium text-brand-600">
            Uploading… {progress}%
          </span>
        ) : null}
      </div>

      {error ? (
        <p role="alert" className="mt-2 text-xs font-medium text-red-600">
          {error}
        </p>
      ) : null}

      <input
        id={`${name}-url`}
        name={name}
        type="text"
        value={url}
        onChange={(event) => setUrl(event.target.value)}
        placeholder="https://… or /products/example.webp"
        className="mt-3 w-full rounded-lg border border-line bg-card px-3 py-2 text-sm text-ink-900 outline-none focus:border-brand-500"
      />

      {url ? (
        <div className="mt-3 overflow-hidden rounded-xl border border-line bg-surface">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={url}
            alt="Artwork preview"
            className="max-h-48 w-full object-contain"
          />
          <div className="flex justify-end border-t border-line p-2">
            <button
              type="button"
              onClick={() => setUrl("")}
              className="rounded-full border border-line px-3 py-1 text-xs font-semibold text-ink-600 transition-colors hover:border-brand-500 hover:text-heading"
            >
              Remove image
            </button>
          </div>
        </div>
      ) : null}
    </div>
  );
}
