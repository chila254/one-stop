"use client";

import { useRef, useState, useSyncExternalStore } from "react";
import QuoteLineFields, { describeLine } from "@/components/quote-line-fields";
import { useQuoteBasket } from "@/components/quote-basket";
import { formatPrice, getProductById, products, type Product } from "@/data/products";
import { site } from "@/data/site";
import {
  COLLECT_COUNTY,
  COUNTIES,
  defaultQuantity,
  minimumQuantity,
  quantityUnit,
  sizesIncomplete,
  type BasketLine,
} from "@/lib/quote-options";
import { whatsappLink } from "@/lib/whatsapp";
import { ARTWORK_MAX_BYTES, uploadArtwork } from "@/lib/artwork-upload";

/*
  The quote flow.

  There is no server here — the site is static — so the form does what a
  salesperson would do: it writes a tidy message and opens WhatsApp with it
  already typed. The visitor still presses send in WhatsApp, which means no
  fake confirmation and no backend to maintain.

  Two shapes, one brief:
  · Basket mode (no product preselected, basket not empty) — every basket
    line gets its own structured fields: quantity, size breakdown,
    garment colours and print placement.
  · Single mode — one product selector with the same structured fields,
    used on product pages and whenever the basket is empty.
  County and deadline belong to the whole quote either way.
*/

type QuoteFormProps = {
  /** Product to preselect, e.g. when the form sits on a product page. Forces single mode. */
  productId?: string;
  className?: string;
};

function formatSize(bytes: number): string {
  if (bytes >= 1024 * 1024) return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  return `${Math.max(1, Math.round(bytes / 1024))} KB`;
}

function newLine(product: Product): BasketLine {
  return {
    productId: product.id,
    quantity: defaultQuantity(product),
    sizes: {},
    placements: [],
    colours: [],
    colourNote: "",
  };
}

/*
  Today's date for the deadline picker. Reading `new Date()` during
  prerender is an error under Cache Components, so it comes from an
  external-store snapshot: "" on the server, the real date after mount.
*/
let cachedToday = "";
function getTodaySnapshot(): string {
  if (cachedToday === "") {
    cachedToday = new Date().toISOString().slice(0, 10);
  }
  return cachedToday;
}
function getServerTodaySnapshot(): string {
  return "";
}
function subscribeToNothing(): () => void {
  return () => {};
}

function formatDeadline(iso: string): string {
  const date = new Date(`${iso}T12:00:00`);
  if (Number.isNaN(date.getTime())) return iso;
  return new Intl.DateTimeFormat("en-KE", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(date);
}

export default function QuoteForm({ productId, className = "" }: QuoteFormProps) {
  const basket = useQuoteBasket();
  const basketMode = productId === undefined && basket.lines.length > 0;

  const initialProduct =
    products.find((product) => product.id === productId) ?? products[0];

  const [selectedId, setSelectedId] = useState(initialProduct.id);
  const [singleLine, setSingleLine] = useState<BasketLine>(() =>
    newLine(initialProduct),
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

  const { county, deadline } = basket.details;

  const today = useSyncExternalStore(
    subscribeToNothing,
    getTodaySnapshot,
    getServerTodaySnapshot,
  );
  const deadlinePast = deadline !== "" && deadline < today;
  const deadlineDays =
    deadline !== "" && !deadlinePast
      ? Math.round(
          (new Date(`${deadline}T12:00:00`).getTime() -
            new Date(`${today}T12:00:00`).getTime()) /
            86400000,
        )
      : null;

  const effectiveLines = basketMode ? basket.lines : [singleLine];
  const effectiveProducts = effectiveLines
    .map((line) => getProductById(line.productId))
    .filter((product): product is Product => product !== undefined);

  const anyInvalid = effectiveLines.some((line) => {
    const product = getProductById(line.productId);
    if (product === undefined) return true;
    return line.quantity < minimumQuantity(product) || sizesIncomplete(line);
  });

  function updateEffectiveLine(productIdToUpdate: string, patch: Partial<BasketLine>) {
    setError("");
    if (basketMode) {
      basket.updateLine(productIdToUpdate, patch);
    } else {
      setSingleLine((current) =>
        current.productId === productIdToUpdate ? { ...current, ...patch } : current,
      );
    }
  }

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

    const itemLines = effectiveLines.flatMap((line, index) => {
      const product = getProductById(line.productId);
      if (product === undefined) return [];
      const rows = [
        `${index + 1}. ${product.name} (${formatPrice(product)}) — ${line.quantity.toLocaleString()} ${quantityUnit(product)}`,
        ...describeLine(line, product).map((row) => `   ${row}`),
      ];
      return rows;
    });

    const deliveryLine =
      county === ""
        ? undefined
        : county === COLLECT_COUNTY
          ? "Delivery: collect from the Nairobi workshop"
          : `Delivery county: ${county}`;
    const deadlineLine =
      deadline !== ""
        ? `Needed by: ${formatDeadline(deadline)}${deadlineDays !== null ? ` (in ${deadlineDays} days)` : ""}`
        : undefined;

    return [
      basketMode
        ? `Quote request — One Stop Garments (${effectiveLines.length} items)`
        : "Quote request — One Stop Garments",
      ...itemLines,
      deliveryLine,
      deadlineLine,
      name.trim() !== "" ? `Name / company: ${name.trim()}` : undefined,
      notes.trim() !== "" ? `Details: ${notes.trim()}` : undefined,
      artworkLine,
    ]
      .filter((line): line is string => line !== undefined)
      .join("\n");
  }

  const link = whatsappLink(buildMessage());

  const uploading = progress !== null;

  function validate(): boolean {
    for (const line of effectiveLines) {
      const product = getProductById(line.productId);
      if (product === undefined) continue;
      if (line.quantity < minimumQuantity(product)) {
        setError(
          `The minimum order for ${product.name} is ${minimumQuantity(product).toLocaleString()} ${quantityUnit(product)}.`,
        );
        return false;
      }
      if (sizesIncomplete(line)) {
        setError(
          `Size breakdown for ${product.name} must add up to ${line.quantity.toLocaleString()} pieces.`,
        );
        return false;
      }
    }
    if (deadlinePast) {
      setError("That deadline date has already passed — pick a future date.");
      return false;
    }
    return true;
  }

  /*
    The action is an ordinary link, not window.open(). Popup blockers and
    in-app browsers (WhatsApp, Facebook, Instagram) silently kill window.open
    on phones, and a real link also works before React has hydrated — the
    server already rendered it with a valid default message.
  */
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
    setArtwork({ name: file.name, size: file.size, file });
    /* Upload at once, on every device, so the visitor sees it finish before
       they press the button. */
    void startUpload(file);
  }

  function send() {
    if (!validate()) return;
    if (uploading) return;

    if (artwork !== null && artworkUrl === "") {
      setError("Wait for the upload to finish, or attach the file in the chat.");
      return;
    }

    setError("");
    window.location.assign(
      whatsappLink(buildMessage(artworkUrl === "" ? undefined : artworkUrl)),
    );
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!uploading) send();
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
            : "Waiting to upload…";

  const singleProduct =
    getProductById(singleLine.productId) ?? effectiveProducts[0] ?? products[0];

  const fieldClass =
    "mt-1.5 w-full rounded-xl border border-line bg-surface px-4 py-3 text-sm text-ink-900 focus:border-brand-500 focus:outline-none";

  return (
    <form
      onSubmit={handleSubmit}
      className={`rounded-3xl border border-line bg-card p-6 sm:p-8 ${className}`}
    >
      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-600">
        Build your quote
      </p>
      <h2 className="mt-2 text-2xl font-light tracking-tight text-heading">
        {basketMode
          ? "Your whole kit, one brief."
          : "Tell us what to price."}
      </h2>

      <div className="mt-6 grid gap-4">
        {basketMode ? (
          <div className="rounded-2xl border border-line bg-surface px-4 py-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-sm font-medium text-heading">
                {basket.lines.length}{" "}
                {basket.lines.length === 1 ? "line" : "lines"} from your basket
              </p>
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => basket.openBasket()}
                  className="text-xs font-medium text-brand-700 underline underline-offset-2 hover:text-heading"
                >
                  View basket
                </button>
                <button
                  type="button"
                  onClick={() => basket.clearBasket()}
                  className="text-xs font-medium text-ink-400 underline underline-offset-2 hover:text-heading"
                >
                  Clear basket
                </button>
              </div>
            </div>
            <p className="mt-1 text-xs leading-relaxed text-ink-400">
              Edit quantities, sizes, colours and placement per line. Add more
              lines from the catalogue whenever you like.
            </p>
          </div>
        ) : (
          <label className="block">
            <span className="text-sm font-medium text-ink-600">Product</span>
            <select
              value={selectedId}
              onChange={(event) => {
                const next = products.find((product) => product.id === event.target.value);
                setSelectedId(event.target.value);
                if (next !== undefined) setSingleLine(newLine(next));
                setError("");
              }}
              className={fieldClass}
            >
              {products.map((product) => (
                <option key={product.id} value={product.id}>
                  {product.name} — {formatPrice(product)}
                </option>
              ))}
            </select>
          </label>
        )}

        {basketMode
          ? basket.lines.map((line) => {
              const product = getProductById(line.productId);
              if (product === undefined) return null;
              return (
                <section
                  key={line.productId}
                  aria-label={product.name}
                  className="border-t border-line pt-5"
                >
                  <div className="mb-3 flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="text-base font-bold text-heading">
                      {product.name}
                      <span className="ml-2 text-xs font-medium text-ink-400">
                        {formatPrice(product)}
                      </span>
                    </h3>
                    <button
                      type="button"
                      onClick={() => basket.removeLine(line.productId)}
                      aria-label={`Remove ${product.name} from quote`}
                      className="text-xs font-medium text-ink-400 underline underline-offset-2 hover:text-heading"
                    >
                      Remove line
                    </button>
                  </div>
                  <QuoteLineFields
                    product={product}
                    line={line}
                    idPrefix={`basket-${product.id}`}
                    onChange={(patch) => updateEffectiveLine(line.productId, patch)}
                  />
                </section>
              );
            })
          : singleProduct !== undefined && (
              <QuoteLineFields
                product={singleProduct}
                line={singleLine}
                idPrefix="single"
                onChange={(patch) => updateEffectiveLine(singleLine.productId, patch)}
              />
            )}

        <div className="grid gap-4 border-t border-line pt-5 sm:grid-cols-2">
          <label className="block">
            <span className="text-sm font-medium text-ink-600">
              Delivery county
            </span>
            <select
              value={county}
              onChange={(event) => {
                basket.setDetails({ county: event.target.value });
                setError("");
              }}
              className={fieldClass}
            >
              <option value="">Select county or collection…</option>
              <option value={COLLECT_COUNTY}>{COLLECT_COUNTY}</option>
              <optgroup label="Delivery to county">
                {COUNTIES.map((nameOfCounty) => (
                  <option key={nameOfCounty} value={nameOfCounty}>
                    {nameOfCounty}
                  </option>
                ))}
              </optgroup>
            </select>
            <span className="mt-1.5 block text-xs text-ink-400">
              We deliver countrywide, packed by size and colour.
            </span>
          </label>

          <label className="block">
            <span className="text-sm font-medium text-ink-600">Needed by</span>
            <input
              type="date"
              min={today}
              value={deadline}
              onChange={(event) => {
                basket.setDetails({ deadline: event.target.value });
                setError("");
              }}
              aria-invalid={deadlinePast}
              className={`${fieldClass} ${deadlinePast ? "border-red-400" : ""}`}
            />
            <span className="mt-1.5 block text-xs text-ink-400">
              {deadlinePast
                ? "That date has passed — pick a future date."
                : deadlineDays !== null
                  ? `In ${deadlineDays} ${deadlineDays === 1 ? "day" : "days"} — tell us the date you need it in hand and we plan backwards.`
                  : "The date you need the finished run in hand."}
            </span>
          </label>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <label className="block">
            <span className="text-sm font-medium text-ink-600">Name or company</span>
            <input
              type="text"
              value={name}
              onChange={(event) => setName(event.target.value)}
              placeholder="e.g. Simba SACCO"
              className={fieldClass}
            />
          </label>

          <label className="block">
            <span className="text-sm font-medium text-ink-600">
              Anything else we should know?
            </span>
            <input
              type="text"
              value={notes}
              onChange={(event) => setNotes(event.target.value)}
              placeholder="e.g. Branches in Nakuru and Eldoret, labels inside each garment"
              className={fieldClass}
            />
          </label>
        </div>

        {/* The file never sits on our site: the browser uploads it to Vercel
            Blob and the WhatsApp message carries the link. */}
        <div>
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
            Logo, proof or reference, up to 25MB. The file is stored for us
            and the link goes into your WhatsApp message.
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
                className={fieldClass}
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
          if (!uploading) send();
        }}
        aria-disabled={anyInvalid || uploading}
        aria-busy={uploading}
        className={`mt-6 block w-full rounded-full px-6 py-3.5 text-center text-sm font-semibold transition-colors ${
          anyInvalid
            ? "cursor-not-allowed bg-line text-ink-400"
            : uploading
              ? "cursor-wait bg-line text-ink-600"
              : "bg-accent-500 text-brand-950 hover:bg-accent-400"
        }`}
      >
        {uploading
          ? `Uploading artwork… ${progress}%`
          : basketMode
            ? `Send quote for ${basket.lines.length} ${basket.lines.length === 1 ? "item" : "items"} on WhatsApp`
            : "Send on WhatsApp"}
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
