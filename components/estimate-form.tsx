"use client";

import { useState } from "react";
import { formatPrice, products } from "@/data/products";
import { site } from "@/data/site";
import { whatsappLink } from "@/lib/whatsapp";

/*
  An indicative estimate, built only from numbers already on the rate card:
    · merchandise — catalogue price range × quantity
    · vehicle wrap — Ksh 800 per m² of panel area
    · street poles — Ksh 5,000 rental + Ksh 6,000 production, per pole
  Nothing here invents a price. It shows a floor, and the CTA says out loud
  that the real figure is confirmed in writing.
*/

const KSH = (value: number) => `Ksh ${Math.round(value).toLocaleString()}`;

type Mode = "merch" | "wrap" | "poles";

const pricedProducts = products.filter(
  (product) => product.priceFrom !== undefined && product.id !== "vehicle-branding" && product.id !== "street-poles",
);

export default function EstimateForm() {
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

  let total = 0;
  let label = "";
  let detail = "";

  if (mode === "merch") {
    total = (product.priceFrom ?? 0) * qty;
    label = `${product.name}, ${qty.toLocaleString()} pieces`;
    detail = `${formatPrice(product)} per piece`;
  } else if (mode === "wrap") {
    total = area * 800;
    label = `Vehicle wrap, ${area.toFixed(1)} m² of panel`;
    detail = `Ksh 800 per m² · ${width}m × ${height}m`;
  } else {
    total = poleCount * 11000;
    label = `${poleCount.toLocaleString()} street poles`;
    detail = "Ksh 5,000 rental + Ksh 6,000 production, per pole";
  }

  const valid =
    mode === "merch" ? quantityValid : mode === "wrap" ? wrapValid : polesValid;

  const message = [
    "Estimate from the website — One Stop Garments",
    label,
    `Indicative total: ${KSH(total)}`,
    detail,
    "Please confirm this figure and availability.",
  ].join("\n");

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
        Based on our published rate card. It is a floor, not a final quote —
        artwork, delivery and fabric choice can move it.
      </p>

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

      <div className="mt-6 rounded-2xl bg-brand-950 p-5 text-white">
        <p className="text-xs uppercase tracking-[0.16em] text-ink-100/60">
          Indicative total
        </p>
        <p className="mt-2 text-3xl font-light tracking-tight">
          {valid ? KSH(total) : "—"}
        </p>
        <p className="mt-1 text-xs text-ink-100/70">
          {valid ? detail : "Enter a valid quantity to see the estimate."}
        </p>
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
        Send this estimate for confirmation
      </a>
    </div>
  );
}
