"use client";

import { useRef, useState } from "react";
import { formatPrice, products } from "@/data/products";
import { site } from "@/data/site";
import { whatsappLink } from "@/lib/whatsapp";
import { ARTWORK_MAX_BYTES, uploadArtwork } from "@/lib/artwork-upload";

/*
  The quote flow.

  There is no server here — the site is static — so the form does what a
  salesperson would do: it writes a tidy message and opens WhatsApp with it
  already typed. The visitor still presses send in WhatsApp, which means no
  fake confirmation and no backend to maintain.
*/

type QuoteFormProps = {
  /** Product to preselect, e.g. when the form sits on a product page. */
  productId?: string;
  className?: string;
};

function formatSize(bytes: number): string {
  if (bytes >= 1024 * 1024) return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  return `${Math.max(1, Math.round(bytes / 1024))} KB`;
}

export default function QuoteForm({ productId, className = "" }: QuoteFormProps) {
  const initialProduct =
    products.find((product) => product.id === productId) ?? products[0];

  const [selectedId, setSelectedId] = useState(initialProduct.id);
  const [quantity, setQuantity] = useState(
    String(initialProduct.minimumQuantity ?? site.minimumRun),
  );
  const [name, setName] = useState("");
  const [notes, setNotes] = useState("");
  const [error, setError] = useState("");
  const [artwork, setArtwork] = useState<{ name: string; size: number; file: File } | null>(null);
  const [artworkUrl, setArtworkUrl] = useState("");
  const [progress, setProgress] = useState<number | null>(null);
  const [uploadFailed, setUploadFailed] = useState(false);
  const [linkText, setLinkText] = useState("");
  const [dragging, setDragging] = useState(false);
  const fileInput = useRef<HTMLInputElement>(null);
  /** Counts picks, so a slow upload from an old file cannot overwrite a new one. */
  const uploadRun = useRef(0);

  const selected = products.find((product) => product.id === selectedId) ?? products[0];
  const minimum = selected.minimumQuantity;
  /* Minimums are a hard floor, not a suggestion: 1,000 pieces for the lines
     that have one, then any number above it. Quote-only lines start at 1. */
  const minQuantity = minimum ?? 1;
  const belowMinimum = Number(quantity) < minQuantity;
  const uploading = progress !== null;

  function buildMessage(uploadLink?: string) {
    const finalLink = uploadLink ?? artworkUrl;
    const artworkLine =
      artwork !== null
        ? finalLink !== ""
          ? `Artwork: ${finalLink}`
          : `Artwork attached: ${artwork.name}`
        : linkText.trim() !== ""
          ? `Artwork link: ${linkText.trim()}`
          : undefined;

    return [
      "Quote request — One Stop Garments",
      `Product: ${selected.name} (${formatPrice(selected)})`,
      `Quantity: ${Number(quantity).toLocaleString()} pieces`,
      name.trim() !== "" ? `Name / company: ${name.trim()}` : undefined,
      notes.trim() !== "" ? `Details: ${notes.trim()}` : undefined,
      artworkLine,
    ]
      .filter((line): line is string => line !== undefined)
      .join("\n");
  }

  const link = whatsappLink(buildMessage());

  /*
    The action is an ordinary link, not window.open(). Popup blockers and
    in-app browsers (WhatsApp, Facebook, Instagram) silently kill window.open
    on phones, and a real link also works before React has hydrated — the
    server already rendered it with a valid default message.
  */
  /*
    A wa.me link can only carry text — it cannot carry a file. The browser can:
    the Web Share API hands the real file to the phone's share sheet, where the
    visitor picks WhatsApp and the artwork arrives as an attachment.

    Where that is not supported (most desktop browsers), the file is uploaded
    to Vercel Blob as soon as it is picked, and the message carries the link.
  */
  function canShareFile(file: File): boolean {
    return (
      typeof navigator !== "undefined" &&
      typeof navigator.canShare === "function" &&
      navigator.canShare({ files: [file] })
    );
  }

  async function shareArtwork(file: File) {
    try {
      await navigator.share({ files: [file], text: buildMessage(), title: "Quote request" });
    } catch (shareError) {
      if (shareError instanceof Error && shareError.name === "AbortError") return;
      setError("Your browser could not attach the file. Attach it in the chat instead.");
      window.location.assign(link);
    }
  }

  async function startUpload(file: File) {
    const run = ++uploadRun.current;
    setProgress(0);
    setUploadFailed(false);
    setArtworkUrl("");
    setError("");
    try {
      const url = await uploadArtwork(file, {
        onProgress: (percent) => {
          if (uploadRun.current === run) setProgress(percent);
        },
      });
      if (uploadRun.current !== run) return;
      setArtworkUrl(url);
      setProgress(null);
    } catch (uploadError) {
      if (uploadRun.current !== run) return;
      setProgress(null);
      setUploadFailed(true);
      setError(
        uploadError instanceof Error
          ? uploadError.message
          : "The upload did not finish. Attach the file in the chat instead.",
      );
    }
  }

  function clearArtwork() {
    uploadRun.current += 1;
    setArtwork(null);
    setArtworkUrl("");
    setProgress(null);
    setUploadFailed(false);
    setError("");
    if (fileInput.current !== null) fileInput.current.value = "";
  }

  function pickFile(file: File | undefined) {
    if (file === undefined) return;
    if (file.size > ARTWORK_MAX_BYTES) {
      clearArtwork();
      setError("That file is over 25MB — send it in the chat or share a link.");
      return;
    }
    clearArtwork();
    const picked = { name: file.name, size: file.size, file };
    setArtwork(picked);
    /* Phones share the file itself on send; computers upload it now so the
       visitor sees it finish before they press the button. */
    if (!canShareFile(file)) void startUpload(file);
  }

  async function send() {
    if (belowMinimum) {
      setError(
        `The minimum order for ${selected.name} is ${minQuantity.toLocaleString()} pieces.`,
      );
      return;
    }

    if (uploading) return;

    if (artwork === null) {
      setError("");
      window.location.assign(link);
      return;
    }

    if (canShareFile(artwork.file)) {
      setError("");
      await shareArtwork(artwork.file);
      return;
    }

    if (artworkUrl === "") {
      setError("Wait for the upload to finish, or attach the file in the chat.");
      return;
    }

    setError("");
    window.location.assign(whatsappLink(buildMessage(artworkUrl)));
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!uploading) void send();
  }

  const statusText =
    artwork === null
      ? ""
      : progress !== null
        ? `Uploading to secure storage… ${progress}%`
        : artworkUrl !== ""
          ? "Uploaded ✓ Link will be added to your message."
          : uploadFailed
            ? "Upload failed."
            : "Attached on send — your phone will open the share sheet.";

  return (
    <form
      onSubmit={handleSubmit}
      className={`rounded-3xl border border-line bg-card p-6 sm:p-8 ${className}`}
    >
      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-600">
        Build your quote
      </p>
      <h2 className="mt-2 text-2xl font-light tracking-tight text-heading">
        Two details and we can price it.
      </h2>

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <label className="block sm:col-span-2">
          <span className="text-sm font-medium text-ink-600">Product</span>
          <select
            value={selectedId}
            onChange={(event) => {
              const next = products.find((product) => product.id === event.target.value);
              setSelectedId(event.target.value);
              setQuantity(String(next?.minimumQuantity ?? site.minimumRun));
              setError("");
            }}
            className="mt-1.5 w-full rounded-xl border border-line bg-surface px-4 py-3 text-sm text-ink-900 focus:border-brand-500 focus:outline-none"
          >
            {products.map((product) => (
              <option key={product.id} value={product.id}>
                {product.name} — {formatPrice(product)}
              </option>
            ))}
          </select>
        </label>

        <label className="block">
          <span className="text-sm font-medium text-ink-600">Quantity</span>
          <input
            type="number"
            min={minQuantity}
            step={100}
            required
            aria-invalid={belowMinimum}
            aria-describedby="quantity-help"
            value={quantity}
            onChange={(event) => {
              setQuantity(event.target.value);
              setError("");
            }}
            className={`mt-1.5 w-full rounded-xl border bg-surface px-4 py-3 text-sm text-ink-900 focus:outline-none ${
              belowMinimum
                ? "border-red-400 focus:border-red-500"
                : "border-line focus:border-brand-500"
            }`}
          />
          <span id="quantity-help" className="mt-1.5 block text-xs text-ink-400">
            {minimum !== undefined
              ? `From ${minimum.toLocaleString()} pieces upwards`
              : "No fixed minimum — ask us"}
          </span>
          {belowMinimum && (
            <span className="mt-1 block text-xs font-medium text-red-600">
              Enter at least {minQuantity.toLocaleString()} pieces
            </span>
          )}
        </label>

        <label className="block">
          <span className="text-sm font-medium text-ink-600">Name or company</span>
          <input
            type="text"
            value={name}
            onChange={(event) => setName(event.target.value)}
            placeholder="e.g. Simba SACCO"
            className="mt-1.5 w-full rounded-xl border border-line bg-surface px-4 py-3 text-sm text-ink-900 placeholder:text-ink-400 focus:border-brand-500 focus:outline-none"
          />
        </label>

        <label className="block sm:col-span-2">
          <span className="text-sm font-medium text-ink-600">
            Colours, sizes or deadline
          </span>
          <textarea
            rows={3}
            value={notes}
            onChange={(event) => setNotes(event.target.value)}
            placeholder="e.g. Purple and white, 500 medium / 500 large, delivery to Nakuru by 20 March"
            className="mt-1.5 w-full rounded-xl border border-line bg-surface px-4 py-3 text-sm text-ink-900 placeholder:text-ink-400 focus:border-brand-500 focus:outline-none"
          />
        </label>

        {/* The file never sits on our site: the phone shares it straight into
            WhatsApp, or the browser uploads it to Vercel Blob and the message
            carries the link. */}
        <div className="sm:col-span-2">
          <span className="text-sm font-medium text-ink-600">Artwork (optional)</span>

          <div
            onDragOver={(event) => {
              event.preventDefault();
              setDragging(true);
            }}
            onDragLeave={() => setDragging(false)}
            onDrop={(event) => {
              event.preventDefault();
              setDragging(false);
              pickFile(event.dataTransfer.files?.[0]);
            }}
            className={`mt-1.5 rounded-2xl border border-dashed px-4 py-4 transition-colors ${
              dragging
                ? "border-brand-500 bg-surface ring-2 ring-brand-500/20"
                : "border-line bg-surface"
            }`}
          >
            {artwork === null ? (
              <div className="flex flex-col items-start gap-3 sm:flex-row sm:items-center">
                <label
                  htmlFor="artwork-file"
                  className="cursor-pointer rounded-full bg-brand-900 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-brand-800"
                >
                  Choose file
                </label>
                <span className="text-xs text-ink-400">
                  or drag and drop it here — PDF, AI, EPS, SVG, PNG, JPG, ZIP
                </span>
              </div>
            ) : (
              <div>
                <div className="flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <p className="truncate text-sm font-medium text-heading">
                      {artwork.name}
                    </p>
                    <p className="text-xs text-ink-400">{formatSize(artwork.size)}</p>
                  </div>
                  <div className="flex shrink-0 items-center gap-3">
                    {uploadFailed && (
                      <button
                        type="button"
                        onClick={() => void startUpload(artwork.file)}
                        className="rounded-full bg-brand-900 px-3 py-1.5 text-xs font-semibold text-white hover:bg-brand-800"
                      >
                        Retry
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={clearArtwork}
                      className="text-xs font-medium text-ink-400 underline underline-offset-2 hover:text-heading"
                    >
                      Remove
                    </button>
                  </div>
                </div>

                {progress !== null && (
                  <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-line">
                    <div
                      className="h-full rounded-full bg-brand-600 transition-[width] duration-200"
                      style={{ width: `${progress}%` }}
                    />
                  </div>
                )}

                <p
                  aria-live="polite"
                  className={`mt-2 text-xs font-medium ${
                    uploadFailed
                      ? "text-red-600"
                      : artworkUrl !== ""
                        ? "text-green-700"
                        : "text-ink-600"
                  }`}
                >
                  {statusText}
                </p>
              </div>
            )}

            <input
              ref={fileInput}
              id="artwork-file"
              type="file"
              accept=".pdf,.ai,.eps,.svg,.png,.jpg,.jpeg,.webp,.zip"
              onChange={(event) => pickFile(event.target.files?.[0])}
              className="sr-only"
            />
          </div>

          <p className="mt-1.5 text-xs leading-relaxed text-ink-400">
            Logo, proof or reference, up to 25MB. On a phone the button opens
            your share sheet with the file attached. On a computer the file is
            stored for us and the link goes into your message.
          </p>

          {artwork === null && (
            <label className="mt-3 block">
              <span className="text-xs font-medium text-ink-600">
                Or paste a link to the file (Google Drive, WeTransfer)
              </span>
              <input
                type="url"
                inputMode="url"
                value={linkText}
                onChange={(event) => setLinkText(event.target.value)}
                placeholder="https://…"
                className="mt-1.5 w-full rounded-xl border border-line bg-surface px-4 py-2.5 text-sm text-ink-900 placeholder:text-ink-400 focus:border-brand-500 focus:outline-none"
              />
            </label>
          )}
        </div>
      </div>

      <a
        href={link}
        data-track="quote_whatsapp"
        target="_blank"
        rel="noopener noreferrer"
        onClick={(event) => {
          /* Every click goes through send(), so the upload can finish first.
             Before hydration the plain href still works. */
          event.preventDefault();
          if (!uploading) void send();
        }}
        aria-disabled={belowMinimum || uploading}
        aria-busy={uploading}
        className={`mt-6 block w-full rounded-full px-6 py-3.5 text-center text-sm font-semibold transition-colors ${
          belowMinimum
            ? "cursor-not-allowed bg-line text-ink-400"
            : uploading
              ? "cursor-wait bg-line text-ink-600"
              : "bg-accent-500 text-brand-950 hover:bg-accent-400"
        }`}
      >
        {uploading ? `Uploading artwork… ${progress}%` : "Send on WhatsApp"}
      </a>

      {error !== "" && (
        <p role="alert" className="mt-3 text-sm font-medium text-red-600">
          {error}
        </p>
      )}

      <p className="mt-3 text-xs leading-relaxed text-ink-400">
        Opens WhatsApp with your request filled in — you press send there.
        Prefer to talk? Call{" "}
        <a
          href={`tel:${site.phones[0].replace(/\s+/g, "")}`}
          className="font-medium text-brand-700 underline underline-offset-2"
        >
          {site.phones[0]}
        </a>
        .
      </p>
    </form>
  );
}
