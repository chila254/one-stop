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
  const [uploading, setUploading] = useState(false);
  const [artwork, setArtwork] = useState<{ name: string; file: File } | null>(null);
  const fileInput = useRef<HTMLInputElement>(null);

  const selected = products.find((product) => product.id === selectedId) ?? products[0];
  const minimum = selected.minimumQuantity;
  /* Minimums are a hard floor, not a suggestion: 1,000 pieces for the lines
     that have one, then any number above it. Quote-only lines start at 1. */
  const minQuantity = minimum ?? 1;
  const belowMinimum = Number(quantity) < minQuantity;

  function buildMessage(artworkUrl?: string) {
    return [
      "Quote request — One Stop Garments",
      `Product: ${selected.name} (${formatPrice(selected)})`,
      `Quantity: ${Number(quantity).toLocaleString()} pieces`,
      name.trim() !== "" ? `Name / company: ${name.trim()}` : undefined,
      notes.trim() !== "" ? `Details: ${notes.trim()}` : undefined,
      artwork !== null
        ? artworkUrl !== undefined
          ? `Artwork: ${artworkUrl}`
          : `Artwork attached: ${artwork.name}`
        : undefined,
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

    Where that is not supported (most desktop browsers), the link still opens
    the chat with the request written out, and the note under the button says
    to attach the file there.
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

  /*
    One path for both the button and the Enter key:
      1. a file the phone can share — hand it to the share sheet, so WhatsApp
         receives it as an attachment;
      2. otherwise upload it and add the link to the message;
      3. no file, or no upload configured — plain text link.
  */
  async function send() {
    if (belowMinimum) {
      setError(
        `The minimum order for ${selected.name} is ${minQuantity.toLocaleString()} pieces.`,
      );
      return;
    }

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

    setError("");
    setUploading(true);
    try {
      const url = await uploadArtwork(artwork.file);
      window.location.assign(whatsappLink(buildMessage(url)));
    } catch (uploadError) {
      setError(
        uploadError instanceof Error
          ? uploadError.message
          : "The upload did not finish. Attach the file in the chat instead.",
      );
      setUploading(false);
    }
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!uploading) void send();
  }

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
          <div className="mt-1.5 flex flex-wrap items-center gap-3 rounded-xl border border-dashed border-line bg-surface px-4 py-3">
            <input
              ref={fileInput}
              type="file"
              accept=".pdf,.ai,.eps,.svg,.png,.jpg,.jpeg,.webp,.zip"
              onChange={(event) => {
                const file = event.target.files?.[0];
                if (file === undefined) {
                  setArtwork(null);
                  return;
                }
                if (file.size > ARTWORK_MAX_BYTES) {
                  setArtwork(null);
                  event.target.value = "";
                  setError("That file is over 25MB — send it in the chat or share a link.");
                  return;
                }
                setArtwork({ name: file.name, file });
                setError("");
              }}
              className="max-w-full text-xs text-ink-600 file:mr-3 file:rounded-full file:border-0 file:bg-brand-900 file:px-3 file:py-1.5 file:text-xs file:font-semibold file:text-white"
            />
            {artwork !== null && (
              <button
                type="button"
                onClick={() => {
                  setArtwork(null);
                  if (fileInput.current !== null) fileInput.current.value = "";
                }}
                className="text-xs font-medium text-ink-400 underline underline-offset-2 hover:text-heading"
              >
                Remove
              </button>
            )}
          </div>
          <span className="mt-1.5 block text-xs leading-relaxed text-ink-400">
            Logo, proof or reference, up to 25MB. On a phone the button opens
            your share sheet with the file attached. On a computer we upload it
            and add the link to your message.
          </span>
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
        {uploading ? "Uploading artwork…" : "Send on WhatsApp"}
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
