"use client";

import { useMemo, useState } from "react";
import ProductCard from "@/components/product-card";
import Link from "next/link";
import {
  categoryLabels,
  products,
  type Product,
  type ProductCategory,
} from "@/data/products";
import { productSearchText, unitRange } from "@/lib/quote-options";

const categoryOrder: ProductCategory[] = [
  "corporate",
  "safety",
  "uniforms",
  "political",
];

/* Per-category accent used on the section heading underline */
const categoryAccent: Record<ProductCategory, string> = {
  corporate: "border-brand-800",
  safety:    "border-leaf-600",
  uniforms:  "border-accent-500",
  political: "border-brand-950",
};

const categoryHeadingColor: Record<ProductCategory, string> = {
  corporate: "text-brand-900",
  safety:    "text-leaf-800",
  uniforms:  "text-accent-600",
  political: "text-brand-950",
};

function priceOf(p: Product): number | null {
  return unitRange(p)?.[0] ?? null;
}

type ActiveCategory = "all" | ProductCategory;

export default function ProductCatalogue() {
  const [query, setQuery]           = useState("");
  const [activeCategory, setActive] = useState<ActiveCategory>("all");
  const [sort, setSort]             = useState<"default" | "price-asc" | "price-desc" | "name">("default");

  const results = useMemo(() => {
    const terms = query.toLowerCase().split(/\s+/).filter(Boolean);

    const filtered = products.filter((p) => {
      if (activeCategory !== "all" && p.category !== activeCategory) return false;
      if (terms.length === 0) return true;
      return terms.every((t) => productSearchText(p).includes(t));
    });

    if (sort === "default") return filtered;
    const sorted = [...filtered];
    if (sort === "name") {
      sorted.sort((a, b) => a.name.localeCompare(b.name));
    } else {
      const dir = sort === "price-asc" ? 1 : -1;
      sorted.sort((a, b) => {
        const pa = priceOf(a), pb = priceOf(b);
        if (pa === null && pb === null) return a.name.localeCompare(b.name);
        if (pa === null) return 1;
        if (pb === null) return -1;
        return (pa - pb) * dir;
      });
    }
    return sorted;
  }, [query, activeCategory, sort]);

  const searching = query.trim() !== "" || sort !== "default";
  /* In search/sort mode show a flat grid; default shows grouped sections */
  const grouped = activeCategory === "all" && !searching;

  /* Category tab counts (against full list, not filtered) */
  const countFor = (cat: ProductCategory) => products.filter((p) => p.category === cat).length;

  return (
    <div>
      {/* ── Filter bar ── */}
      <div className="sticky top-[57px] z-30 border-b border-line bg-card/95 backdrop-blur-md">
        <div className="mx-auto max-w-7xl px-5 sm:px-6">

          {/* Category tabs */}
          <div className="flex items-center gap-1 overflow-x-auto pb-0 pt-3 scrollbar-none sm:gap-2">
            {(["all", ...categoryOrder] as const).map((cat) => {
              const label = cat === "all" ? "All products" : categoryLabels[cat];
              const count = cat === "all" ? products.length : countFor(cat);
              const active = activeCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => { setActive(cat); setQuery(""); setSort("default"); }}
                  className={`flex shrink-0 items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold transition-colors ${
                    active
                      ? "bg-brand-900 text-white"
                      : "border border-line bg-surface text-ink-600 hover:border-brand-500 hover:text-heading"
                  }`}
                >
                  {label}
                  <span className={`rounded-full px-1.5 py-0.5 font-mono text-[9px] font-bold ${active ? "bg-white/20 text-white" : "bg-line text-ink-400"}`}>
                    {count}
                  </span>
                </button>
              );
            })}

            {/* Sort — pushed right */}
            <div className="ml-auto shrink-0 pb-3">
              <select
                value={sort}
                onChange={(e) => setSort(e.target.value as typeof sort)}
                className="rounded-full border border-line bg-surface px-3 py-2 text-xs font-semibold text-ink-600 focus:border-brand-500 focus:outline-none"
              >
                <option value="default">Default order</option>
                <option value="price-asc">Price: low → high</option>
                <option value="price-desc">Price: high → low</option>
                <option value="name">Name: A – Z</option>
              </select>
            </div>
          </div>

          {/* Search input */}
          <div className="pb-3 pt-2">
            <input
              type="search"
              value={query}
              onChange={(e) => { setQuery(e.target.value); setActive("all"); }}
              placeholder='Search — try "scrubs", "jacket", "campaign"…'
              aria-label="Search products"
              className="w-full rounded-xl border border-line bg-surface px-4 py-2.5 text-sm text-ink-900 placeholder:text-ink-400 focus:border-brand-500 focus:outline-none"
            />
          </div>
        </div>
      </div>

      {/* ── Result count ── */}
      <div className="mx-auto max-w-7xl px-5 pb-0 pt-5 sm:px-6">
        <p className="text-xs text-ink-400">
          {results.length === products.length
            ? `${products.length} products`
            : `${results.length} of ${products.length} products`}
          {query.trim() !== "" && (
            <button
              type="button"
              onClick={() => { setQuery(""); setSort("default"); }}
              className="ml-3 font-semibold text-brand-700 underline underline-offset-2 hover:text-heading"
            >
              Clear
            </button>
          )}
        </p>
      </div>

      {/* ── Empty state ── */}
      {results.length === 0 && (
        <div className="mx-auto max-w-7xl px-5 py-16 text-center sm:px-6">
          <p className="text-xl font-light text-heading">Nothing matches that.</p>
          <p className="mt-2 text-sm text-ink-600">We make far more than this catalogue lists — send us your brief.</p>
          <Link href="/quote" className="mt-6 inline-block rounded-full bg-brand-900 px-6 py-3 text-sm font-semibold text-white hover:bg-brand-800">
            Request a quote
          </Link>
        </div>
      )}

      {/* ── GROUPED VIEW — category sections ── */}
      {grouped && results.length > 0 && (
        <div className="mx-auto max-w-7xl space-y-14 px-5 py-8 sm:px-6">
          {categoryOrder.map((cat) => {
            const items = results.filter((p) => p.category === cat);
            if (items.length === 0) return null;
            return (
              <section key={cat} id={`cat-${cat}`} className="scroll-mt-32">
                {/* Section heading */}
                <div className={`mb-6 flex items-baseline justify-between border-b-2 pb-3 ${categoryAccent[cat]}`}>
                  <h2 className={`text-2xl font-semibold tracking-tight ${categoryHeadingColor[cat]}`}>
                    {categoryLabels[cat]}
                    <span className="ml-2 font-mono text-xs font-normal text-ink-400">
                      {items.length} {items.length === 1 ? "product" : "products"}
                    </span>
                  </h2>
                  <button
                    type="button"
                    onClick={() => setActive(cat)}
                    className="text-xs font-semibold text-brand-700 underline underline-offset-2 hover:text-heading"
                  >
                    View only {categoryLabels[cat].toLowerCase()} →
                  </button>
                </div>

                {/* Product grid */}
                <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
                  {items.map((p) => (
                    <ProductCard key={p.id} product={p} />
                  ))}
                </div>

                {/* Per-category CTA */}
                <div className="mt-6 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-line bg-surface px-5 py-4">
                  <p className="text-sm text-ink-600">
                    Need a <strong className="text-heading">{categoryLabels[cat].toLowerCase()}</strong> item not listed?
                  </p>
                  <Link
                    href="/quote"
                    className="rounded-full bg-brand-900 px-5 py-2 text-xs font-semibold text-white hover:bg-brand-800"
                  >
                    Request a quote
                  </Link>
                </div>
              </section>
            );
          })}
        </div>
      )}

      {/* ── FLAT VIEW — search / sort / single-category ── */}
      {!grouped && results.length > 0 && (
        <div className="mx-auto max-w-7xl px-5 py-8 sm:px-6">
          {/* Category heading when browsing one category */}
          {activeCategory !== "all" && (
            <div className={`mb-6 border-b-2 pb-3 ${categoryAccent[activeCategory]}`}>
              <h2 className={`text-2xl font-semibold tracking-tight ${categoryHeadingColor[activeCategory]}`}>
                {categoryLabels[activeCategory]}
              </h2>
            </div>
          )}

          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
            {results.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
