"use client";

import { useState } from "react";
import { useQuoteBasket } from "@/components/quote-basket";
import { formatPrice, getProductById, products } from "@/data/products";
import { site } from "@/data/site";
import {
  KSH,
  basketTotals,
  quantityUnit,
  unitRange,
} from "@/lib/quote-options";
import { whatsappLink } from "@/lib/whatsapp";

/*
  An indicative estimate, built only from numbers already on the rate card.

  Basket-aware: when the quote basket has lines, the estimate prices those
  exact lines (per-line ranges plus a total, using the same unitRange()
  and basketTotals() helpers as the basket drawer, so the two never
  disagree). With an empty basket it falls back to the quick single-item
  estimator: merchandise range × quantity, Ksh 800 per m² for wraps, and
  Ksh 5,000 rental + Ksh 6,000 production per street pole.

  Nothing here invents a price. It shows a range, and the CTA says out
  loud that the real figure is confirmed in writing.
*/

type Mode = "merch" | "wrap" | "poles";

const pricedProducts = products.filter(
  (product) => product.priceFrom !== undefined && product.id !== "vehicle-branding" && product.id !== "street-poles",
);

export default function EstimateForm() {
  const basket = useQuoteBasket();
  const hasBasket = basket.lines.length > 0;
  const totals = basketTotals(basket.lines);

  const [mode, setMode] = useState<Mode>("merch");

  const [productId, setProductId] = useState("t-shirts");
  const [quantity, setQuantity] = useState("1000");

  const [width, setWidth] = useState("2.4");
  const [height, setHeight] = useState("1.6");

  const [poles, setPoles] = useState("10");

  const product =
    pricedProducts.find((item) => item.id === productId) ?? pricedProducts[0];

  /* A quantity below the line's minimum is not a valid order, so the
     estimate stays empty instead of showing a number the company cannot sell. */
  const minQuantity = product.minimumQuantity ?? 1;
  const qty = Number(quantity);
  const quantityValid = Number.isFinite(qty) && qty >= minQuantity;

  const area = Number(width) * Number(height);
  const wrapValid = Number.isFinite(area) && area > 0;
  const poleCount = Number(poles);
  const polesValid = Number.isFinite(poleCount) && poleCount >= 1;

  const fallbackValid =
    mode === "merch" ? quantityValid : mode === "wrap" ? wrapValid : polesValid;
  const basketValid =
    hasBasket && basket.lines.every((line) => line.quantity > 0);
  const valid = hasBasket ? basketValid : fallbackValid;

  /* --- Single-item fallback totals (range where the rate card has one) --- */
  const merchRange = unitRange(product) ?? [product.priceFrom ?? 0, product.priceFrom ?? 0];
  let fallbackLow = 0;
  let fallbackHigh = 0;
  let fallbackLabel = "";
  let fallbackDetail = "";

  if (mode === "merch") {
    fallbackLow = merchRange[0] * qty;
    fallbackHigh = merchRange[1] * qty;
    fallbackLabel = `${product.name}, ${qty.toLocaleString()} pieces`;
    fallbackDetail = `${formatPrice(product)} per piece`;
  } else if (mode === "wrap") {
    fallbackLow = area * 800;
    fallbackHigh = fallbackLow;
    fallbackLabel = `Vehicle wrap, ${area.toFixed(1)} m² of panel`;
    fallbackDetail = `Ksh 800 per m² · ${width}m × ${height}m`;
  } else {
    fallbackLow = poleCount * 11000;
    fallbackHigh = fallbackLow;
    fallbackLabel = `${poleCount.toLocaleString()} street poles`;
    fallbackDetail = "Ksh 5,000 rental + Ksh 6,000 production, per pole";
  }

  /* --- Basket totals --- */
  const totalLow = hasBasket ? totals.low : fallbackLow;
  const totalHigh = hasBasket ? totals.high : fallbackHigh;

  const basketRows = basket.lines.flatMap((line) => {
    const lineProduct = getProductById(line.productId);
    if (lineProduct === undefined) return [];
    const range = unitRange(lineProduct);
    return [
      {
        productId: line.productId,
        name: lineProduct.name,
        quantityLabel: `${line.quantity.toLocaleString()} ${quantityUnit(lineProduct)}`,
        rangeLabel:
          range === null
            ? "Quote only"
            : range[0] === range[1]
              ? KSH(range[0] * line.quantity)
              : `${KSH(range[0] * line.quantity)} – ${KSH(range[1] * line.quantity)}`,
      },
    ];
  });

  const basketMessage = [
    `Estimate from the website — One Stop Garments (quote basket, ${basket.lines.length} ${basket.lines.length === 1 ? "line" : "lines"})`,
    ...basketRows.map(
      (row) => `${row.name} — ${row.quantityLabel}: ${row.rangeLabel}`,
    ),
    totals.pricedCount > 0
      ? `Indicative total: ${totals.low === totals.high ? KSH(totals.low) : `${KSH(totals.low)} – ${KSH(totals.high)}`}`
      : undefined,
    totals.quoteOnlyCount > 0
      ? `Plus ${totals.quoteOnlyCount} quote-only ${totals.quoteOnlyCount === 1 ? "line" : "lines"} to confirm in writing`
      : undefined,
    "Please confirm this figure and availability.",
  ]
    .filter((line): line is string => line !== undefined)
    .join("\n");

  const fallbackMessage = [
    "Estimate from the website — One Stop Garments",
    fallbackLabel,
    `Indicative total: ${fallbackLow === fallbackHigh ? KSH(fallbackLow) : `${KSH(fallbackLow)} – ${KSH(fallbackHigh)}`}`,
    fallbackDetail,
    "Please confirm this figure and availability.",
  ].join("\n");

  const message = hasBasket ? basketMessage : fallbackMessage;

  const basketDetail =
    totals.quoteOnlyCount > 0
      ? `${totals.pricedCount} priced ${totals.pricedCount === 1 ? "line" : "lines"} from catalogue prices · ${totals.quoteOnlyCount} quote-only to confirm`
      : `${totals.pricedCount} priced ${totals.pricedCount === 1 ? "line" : "lines"} from catalogue prices, before VAT and delivery`;

  const detail = hasBasket
    ? basketValid
      ? basketDetail
      : "A basket line has no quantity — fix it in the basket to see the estimate."
    : fallbackValid
      ? fallbackDetail
      : "Enter a valid quantity to see the estimate.";

  const modes: { value: Mode; label: string }[] = [
    { value: "merch", label: "Merchandise" },
    { value: "wrap", label: "Vehicle wrap" },
    { value: "poles", label: "Street poles" },
  ];

  const fieldClass =
    "mt-1.5 w-full rounded-xl border border-line bg-surface px-4 py-3 text-sm text-ink-900 focus:border-brand-500 focus:outline-none";

  return (
    <div className="rounded-3xl border border-line bg-card p-6 sm:p-8">
      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-600">
        Instant estimate
      </p>
      <h2 className="mt-2 text-2xl font-light tracking-tight text-heading">
        A ballpark, before you call.
      </h2>
      <p className="mt-2 text-sm leading-relaxed text-ink-600">
        {hasBasket
          ? "Priced from the lines in your quote basket, using the same catalogue ranges as your basket drawer. It is a floor, not a final quote — artwork, delivery and fabric choice can move it."
          : "Based on our published rate card. It is a floor, not a final quote — artwork, delivery and fabric choice can move it."}
      </p>

      {hasBasket ? (
        <div className="mt-5 rounded-2xl border border-line bg-surface p-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="text-sm font-semibold text-heading">
              Your basket — {basket.lines.length}{" "}
              {basket.lines.length === 1 ? "line" : "lines"}
            </p>
            <button
              type="button"
              onClick={() => basket.openBasket()}
              className="text-xs font-semibold text-brand-700 underline decoration-accent-500 underline-offset-4 hover:text-heading"
            >
              Edit basket
            </button>
          </div>
          <ul className="mt-3 divide-y divide-line">
            {basketRows.map((row) => (
              <li
                key={row.productId}
                className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5 py-2.5"
              >
                <span className="text-sm text-heading">
                  <span className="font-medium">{row.name}</span>{" "}
                  <span className="text-xs text-ink-400">{row.quantityLabel}</span>
                </span>
                <span
                  className={`text-sm font-semibold ${
                    row.rangeLabel === "Quote only" ? "text-ink-400" : "text-heading"
                  }`}
                >
                  {row.rangeLabel}
                </span>
              </li>
            ))}
          </ul>
          <p className="mt-3 text-xs leading-relaxed text-ink-400">
            Add or remove lines from the catalogue or the basket drawer, and
            this estimate updates with them. Clear the basket to price a
            single item below instead.
          </p>
        </div>
      ) : (
        <>
          <div className="mt-5 flex flex-wrap gap-2" role="group" aria-label="What are you pricing?">
            {modes.map((option) => (
              <button
                key={option.value}
                type="button"
                onClick={() => setMode(option.value)}
                aria-pressed={mode === option.value}
                className={`rounded-full border px-4 py-2 text-xs font-semibold transition-colors ${
                  mode === option.value
                    ? "border-brand-900 bg-brand-900 text-white"
                    : "border-line bg-card text-ink-600 hover:border-brand-500 hover:text-heading"
                }`}
              >
                {option.label}
              </button>
            ))}
          </div>

          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            {mode === "merch" && (
              <>
                <label className="block sm:col-span-2">
                  <span className="text-sm font-medium text-ink-600">Product</span>
                  <select
                    value={productId}
                    onChange={(event) => {
                      const next = pricedProducts.find((item) => item.id === event.target.value);
                      setProductId(event.target.value);
                      setQuantity(String(next?.minimumQuantity ?? site.minimumRun));
                    }}
                    className={fieldClass}
                  >
                    {pricedProducts.map((item) => (
                      <option key={item.id} value={item.id}>
                        {item.name} — {formatPrice(item)}
                      </option>
                    ))}
                  </select>
                </label>
                <label className="block sm:col-span-2">
                  <span className="text-sm font-medium text-ink-600">Quantity</span>
                  <input
                    type="number"
                    min={minQuantity}
                    step={100}
                    value={quantity}
                    onChange={(event) => setQuantity(event.target.value)}
                    className={fieldClass}
                  />
                  <span className="mt-1.5 block text-xs text-ink-400">
                    Minimum {minQuantity.toLocaleString()} for this line
                  </span>
                </label>
              </>
            )}

            {mode === "wrap" && (
              <>
                <label className="block">
                  <span className="text-sm font-medium text-ink-600">Panel width (m)</span>
                  <input
                    type="number"
                    min="0.3"
                    step="0.1"
                    value={width}
                    onChange={(event) => setWidth(event.target.value)}
                    className={fieldClass}
                  />
                </label>
                <label className="block">
                  <span className="text-sm font-medium text-ink-600">Panel height (m)</span>
                  <input
                    type="number"
                    min="0.3"
                    step="0.1"
                    value={height}
                    onChange={(event) => setHeight(event.target.value)}
                    className={fieldClass}
                  />
                </label>
                <p className="text-xs text-ink-400 sm:col-span-2">
                  Measure one side of the vehicle. Two-sided wraps are quoted as two areas.
                </p>
              </>
            )}

            {mode === "poles" && (
              <label className="block sm:col-span-2">
                <span className="text-sm font-medium text-ink-600">Number of poles</span>
                <input
                  type="number"
                  min="1"
                  step="1"
                  value={poles}
                  onChange={(event) => setPoles(event.target.value)}
                  className={fieldClass}
                />
                <span className="mt-1.5 block text-xs text-ink-400">
                  Includes rental and production per pole; installation quoted separately.
                </span>
              </label>
            )}
          </div>
        </>
      )}

      <div className="mt-6 rounded-2xl bg-brand-950 p-5 text-white">
        <p className="text-xs uppercase tracking-[0.16em] text-ink-100/60">
          Indicative total
        </p>
        <p className="mt-2 text-3xl font-light tracking-tight">
          {!valid || (hasBasket && totals.pricedCount === 0)
            ? "—"
            : totalLow === totalHigh
              ? KSH(totalLow)
              : `${KSH(totalLow)} – ${KSH(totalHigh)}`}
        </p>
        <p className="mt-1 text-xs text-ink-100/70">{detail}</p>
      </div>

      <a
        href={whatsappLink(message)}
        target="_blank"
        rel="noopener noreferrer"
        data-track="estimate_whatsapp"
        aria-disabled={!valid}
        onClick={(event) => {
          if (!valid) event.preventDefault();
        }}
        className={`mt-4 block w-full rounded-full px-6 py-3.5 text-center text-sm font-semibold transition-colors ${
          valid
            ? "bg-accent-500 text-brand-950 hover:bg-accent-400"
            : "cursor-not-allowed bg-line text-ink-400"
        }`}
      >
        {hasBasket ? "Send this basket estimate for confirmation" : "Send this estimate for confirmation"}
      </a>
    </div>
  );
}
