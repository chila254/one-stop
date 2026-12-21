"use client";

import { useState, useSyncExternalStore } from "react";
import QuoteLineFields, { describeLine } from "@/components/quote-line-fields";
import { useQuoteBasket } from "@/components/quote-basket";
import { categoryLabels, getProductById, products, type Product } from "@/data/products";
import { site } from "@/data/site";
import {
  COLLECT_COUNTY,
  COUNTIES,
  defaultQuantity,
  quantityUnit,
  sizesIncomplete,
  type BasketLine,
} from "@/lib/quote-options";
import { whatsappLink } from "@/lib/whatsapp";
import { submitInquiryAction } from "@/lib/inquiry-actions";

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

function newLine(product: Product): BasketLine {
  return {
    productId: product.id,
    quantity: defaultQuantity(),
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
    return line.quantity < 1 || sizesIncomplete(line);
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

  function buildMessage() {
    const itemLines = effectiveLines.flatMap((line, index) => {
      const product = getProductById(line.productId);
      if (product === undefined) return [];
      const rows = [
        `${index + 1}. ${product.name} — ${line.quantity.toLocaleString()} ${quantityUnit()}`,
        ...describeLine(line).map((row) => `   ${row}`),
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
    ]
      .filter((line): line is string => line !== undefined)
      .join("\n");
  }

  const link = whatsappLink(buildMessage());

  function validate(): boolean {
    for (const line of effectiveLines) {
      const product = getProductById(line.productId);
      if (product === undefined) continue;
      if (line.quantity < 1) {
        setError(`Enter a quantity for ${product.name}.`);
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

  function send() {
    if (!validate()) return;

    // Store the request for follow-up in the admin area. This never blocks
    // the WhatsApp redirect.
    void submitInquiryAction({
      name: name.trim() || undefined,
      county: county || undefined,
      deadline: deadline || undefined,
      notes: notes.trim() || undefined,
      products: effectiveLines
        .map((line) => {
          const product = getProductById(line.productId);
          if (product === undefined) return null;
          return { productId: product.id, name: product.name, quantity: line.quantity };
        })
        .filter((item): item is { productId: string; name: string; quantity: number } => item !== null),
    });

    setError("");
    window.location.assign(whatsappLink(buildMessage()));
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    send();
  }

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
          : "Tell us what you need."}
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
              {(
                ["corporate", "safety", "uniforms", "political", "promotional"] as const
              ).map((cat) => {
                const items = products.filter((product) => product.category === cat);
                if (items.length === 0) return null;
                return (
                  <optgroup key={cat} label={categoryLabels[cat]}>
                    {items.map((product) => (
                      <option key={product.id} value={product.id}>
                        {product.name}
                      </option>
                    ))}
                  </optgroup>
                );
              })}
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

      </div>

      <a
        href={link}
        data-track="quote_whatsapp"
        target="_blank"
        rel="noopener noreferrer"
        onClick={(event) => {
          event.preventDefault();
          send();
        }}
        aria-disabled={anyInvalid}
        className={`mt-6 block w-full rounded-full px-6 py-3.5 text-center text-sm font-semibold transition-colors ${
          anyInvalid
            ? "cursor-not-allowed bg-line text-ink-400"
            : "bg-accent-500 text-brand-950 hover:bg-accent-400"
        }`}
      >
        {basketMode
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
