"use client";

import type { Product } from "@/data/products";
import {
  COLOUR_SUGGESTIONS,
  GARMENT_SIZES,
  isSizedProduct,
  minimumQuantity,
  placementOptions,
  quantityStep,
  quantityUnit,
  sizeTotal,
  sizesIncomplete,
  type BasketLine,
} from "@/lib/quote-options";

/*
  The structured part of one quote line: quantity, size breakdown,
  garment colours and print placement. Used for every line in basket
  mode and for the single selected product otherwise, so both paths
  ask exactly the same questions a salesperson would.
*/

type QuoteLineFieldsProps = {
  product: Product;
  line: BasketLine;
  /** Unique prefix so label ids never collide between lines. */
  idPrefix: string;
  onChange: (patch: Partial<BasketLine>) => void;
};

const fieldClass =
  "mt-1.5 w-full rounded-xl border border-line bg-surface px-4 py-3 text-sm text-ink-900 focus:border-brand-500 focus:outline-none";

export default function QuoteLineFields({
  product,
  line,
  idPrefix,
  onChange,
}: QuoteLineFieldsProps) {
  const minimum = minimumQuantity(product);
  const belowMinimum = line.quantity < minimum;
  const sized = isSizedProduct(product);
  const total = sizeTotal(line);
  const remaining = line.quantity - total;
  const placement = placementOptions(product);
  const multiPlacement = placement.options.length > 1;

  function toggleInList(list: string[], value: string): string[] {
    return list.includes(value)
      ? list.filter((item) => item !== value)
      : [...list, value];
  }

  function setSize(size: string, raw: string) {
    const next = { ...line.sizes };
    const count = Number(raw);
    if (raw.trim() === "" || !Number.isFinite(count) || count <= 0) {
      delete next[size];
    } else {
      next[size] = Math.round(count);
    }
    onChange({ sizes: next });
  }

  return (
    <div className="grid gap-4 sm:grid-cols-2">
      <label className="block">
        <span className="text-sm font-medium text-ink-600">
          Quantity ({quantityUnit(product)})
        </span>
        <input
          id={`${idPrefix}-quantity`}
          type="number"
          min={minimum}
          step={quantityStep(product)}
          required
          aria-invalid={belowMinimum}
          value={line.quantity || ""}
          placeholder={String(minimum)}
          onChange={(event) => {
            const next = Number(event.target.value);
            onChange({ quantity: Number.isFinite(next) ? next : 0 });
          }}
          className={`mt-1.5 w-full rounded-xl border bg-surface px-4 py-3 text-sm text-ink-900 focus:outline-none ${
            belowMinimum
              ? "border-red-400 focus:border-red-500"
              : "border-line focus:border-brand-500"
          }`}
        />
        <span className="mt-1.5 block text-xs text-ink-400">
          {product.minimumQuantity !== undefined
            ? `From ${minimum.toLocaleString()} ${quantityUnit(product)} upwards`
            : quantityUnit(product) === "pieces"
              ? "No fixed minimum — ask us"
              : product.id === "vehicle-branding"
                ? "Square metres of panel area — measure one side of the vehicle"
                : "Poles for the agreed rental period"}
        </span>
        {belowMinimum && (
          <span className="mt-1 block text-xs font-medium text-red-600">
            Enter at least {minimum.toLocaleString()} {quantityUnit(product)}
          </span>
        )}
      </label>

      {sized && (
        <fieldset className="block">
          <legend className="text-sm font-medium text-ink-600">
            Size breakdown
            <span className="ml-2 text-xs font-normal text-ink-400">
              optional, but it speeds up packing
            </span>
          </legend>
          <div className="mt-1.5 grid grid-cols-4 gap-2">
            {GARMENT_SIZES.map((size) => (
              <label key={size} className="block">
                <span className="sr-only">{product.name} size {size}</span>
                <span
                  aria-hidden="true"
                  className="block text-center text-[11px] font-semibold uppercase tracking-wide text-ink-400"
                >
                  {size}
                </span>
                <input
                  type="number"
                  min={0}
                  step={1}
                  inputMode="numeric"
                  aria-label={`${product.name} quantity in size ${size}`}
                  value={line.sizes[size] ?? ""}
                  placeholder="0"
                  onChange={(event) => setSize(size, event.target.value)}
                  className="mt-1 w-full rounded-lg border border-line bg-surface px-2 py-2 text-center text-sm text-ink-900 focus:border-brand-500 focus:outline-none"
                />
              </label>
            ))}
          </div>
          <span
            aria-live="polite"
            className={`mt-1.5 block text-xs ${
              sizesIncomplete(line) ? "font-medium text-red-600" : "text-ink-400"
            }`}
          >
            {total === 0
              ? "Leave blank and tell us the split in the notes, or split it here."
              : sizesIncomplete(line)
                ? `${remaining > 0 ? `${remaining.toLocaleString()} still to assign` : `${Math.abs(remaining).toLocaleString()} over the quantity`} — sizes must add up to ${line.quantity.toLocaleString()}.`
                : `Sizes add up to ${total.toLocaleString()} ✓`}
          </span>
        </fieldset>
      )}

      <div className={sized ? "sm:col-span-2" : "block"}>
        <span className="text-sm font-medium text-ink-600">Garment colours</span>
        <div className="mt-2 flex flex-wrap gap-1.5" role="group" aria-label={`${product.name} garment colours`}>
          {COLOUR_SUGGESTIONS.map((colour) => {
            const active = line.colours.includes(colour);
            return (
              <button
                key={colour}
                type="button"
                aria-pressed={active}
                onClick={() =>
                  onChange({ colours: toggleInList(line.colours, colour) })
                }
                className={`rounded-full border px-3 py-1 text-xs font-medium transition-colors ${
                  active
                    ? "border-brand-900 bg-brand-900 text-white"
                    : "border-line bg-card text-ink-600 hover:border-brand-500 hover:text-heading"
                }`}
              >
                {colour}
              </button>
            );
          })}
        </div>
        <label className="mt-2 block">
          <span className="sr-only">{product.name} colour details</span>
          <input
            type="text"
            value={line.colourNote}
            onChange={(event) => onChange({ colourNote: event.target.value })}
            placeholder="e.g. purple body, white sleeves — or your exact colours"
            className={fieldClass}
          />
        </label>
      </div>

      <div className={sized ? "sm:col-span-2" : "block"}>
        <span className="text-sm font-medium text-ink-600">
          {placement.label}
        </span>
        {multiPlacement ? (
          <div
            className="mt-2 flex flex-wrap gap-1.5"
            role="group"
            aria-label={`${product.name} ${placement.label.toLowerCase()}`}
          >
            {placement.options.map((option) => {
              const active = line.placements.includes(option);
              return (
                <button
                  key={option}
                  type="button"
                  aria-pressed={active}
                  onClick={() =>
                    onChange({
                      placements: toggleInList(line.placements, option),
                    })
                  }
                  className={`rounded-full border px-3 py-1 text-xs font-medium transition-colors ${
                    active
                      ? "border-brand-900 bg-brand-900 text-white"
                      : "border-line bg-card text-ink-600 hover:border-brand-500 hover:text-heading"
                  }`}
                >
                  {option}
                </button>
              );
            })}
          </div>
        ) : (
          <p className="mt-1.5 text-sm text-ink-600">
            {placement.options[0]} — fixed for this product.
          </p>
        )}
      </div>
    </div>
  );
}

/** One-line summary of a line's structured answers, for the WhatsApp text. */
export function describeLine(line: BasketLine, product: Product): string[] {
  const rows: string[] = [];

  const sizeEntries = GARMENT_SIZES.map((size) => ({
    size,
    count: line.sizes[size],
  })).filter((entry) => (entry.count ?? 0) > 0);
  if (sizeEntries.length > 0) {
    rows.push(
      `Sizes: ${sizeEntries.map((entry) => `${entry.size} ${entry.count!.toLocaleString()}`).join(", ")}`,
    );
  }

  const colours = [
    ...line.colours,
    ...(line.colourNote.trim() !== "" ? [line.colourNote.trim()] : []),
  ];
  if (colours.length > 0) rows.push(`Colours: ${colours.join(", ")}`);

  if (line.placements.length > 0) {
    rows.push(`${placementOptions(product).label}: ${line.placements.join(", ")}`);
  } else if (placementOptions(product).options.length === 1) {
    rows.push(
      `${placementOptions(product).label}: ${placementOptions(product).options[0]}`,
    );
  }

  return rows;
}
