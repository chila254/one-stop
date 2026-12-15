"use client";

import { useMemo, useState } from "react";
import ProductCard from "@/components/product-card";
import {
  categoryLabels,
  products,
  type Product,
  type ProductCategory,
} from "@/data/products";
import { productSearchText, unitRange } from "@/lib/quote-options";

/*
  Catalogue browsing: search by name or occasion ("rally", "uniform"),
  filter to priced lines or quote-only lines, and sort by price or name.
  "Featured" keeps the old grouped-by-category layout with anchor chips;
  any other sort shows one flat results grid so the order means something.
*/

type PriceFilter = "all" | "priced" | "quote";
type Sort = "featured" | "price-asc" | "price-desc" | "name";

const categoryOrder: ProductCategory[] = [
  "apparel",
  "headwear",
  "accessories",
  "outdoor",
  "vehicle",
];

const priceFilters: { value: PriceFilter; label: string }[] = [
  { value: "all", label: "All lines" },
  { value: "priced", label: "Priced" },
  { value: "quote", label: "Quote only" },
];

function priceOf(product: Product): number | null {
  return unitRange(product)?.[0] ?? null;
}

export default function ProductCatalogue() {
  const [query, setQuery] = useState("");
  const [priceFilter, setPriceFilter] = useState<PriceFilter>("all");
  const [sort, setSort] = useState<Sort>("featured");

  const results = useMemo(() => {
    const terms = query.toLowerCase().split(/\s+/).filter(Boolean);
    const filtered = products.filter((product) => {
      if (priceFilter === "priced" && priceOf(product) === null) return false;
      if (priceFilter === "quote" && priceOf(product) !== null) return false;
      if (terms.length === 0) return true;
      const haystack = productSearchText(product);
      return terms.every((term) => haystack.includes(term));
    });

    if (sort === "featured") return filtered;
    const sorted = [...filtered];
    if (sort === "name") {
      sorted.sort((a, b) => a.name.localeCompare(b.name));
    } else {
      const direction = sort === "price-asc" ? 1 : -1;
      sorted.sort((a, b) => {
        const priceA = priceOf(a);
        const priceB = priceOf(b);
        /* Quote-only lines have no price to sort by: always last. */
        if (priceA === null && priceB === null) return a.name.localeCompare(b.name);
        if (priceA === null) return 1;
        if (priceB === null) return -1;
        return (priceA - priceB) * direction;
      });
    }
    return sorted;
  }, [query, priceFilter, sort]);

  const filtersActive = query.trim() !== "" || priceFilter !== "all" || sort !== "featured";
  const grouped = sort === "featured";

  function clearFilters() {
    setQuery("");
    setPriceFilter("all");
    setSort("featured");
  }

  const fieldClass =
    "w-full rounded-full border border-line bg-card px-4 py-2.5 text-sm text-ink-900 focus:border-brand-500 focus:outline-none";

  return (
    <div>
      <div className="grid gap-3 rounded-3xl border border-line bg-surface p-4 sm:p-5 lg:grid-cols-[1.4fr_auto_auto] lg:items-end">
        <label className="block">
          <span className="text-xs font-semibold uppercase tracking-[0.14em] text-ink-400">
            Search the catalogue
          </span>
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Try “rally”, “uniform” or “giveaway”…"
            aria-label="Search products by name or use"
            className={`${fieldClass} mt-2`}
          />
        </label>

        <div>
          <span className="text-xs font-semibold uppercase tracking-[0.14em] text-ink-400">
            Pricing
          </span>
          <div
            className="mt-2 flex flex-wrap gap-1.5"
            role="group"
            aria-label="Filter by pricing"
          >
            {priceFilters.map((option) => (
              <button
                key={option.value}
                type="button"
                aria-pressed={priceFilter === option.value}
                onClick={() => setPriceFilter(option.value)}
                className={`rounded-full border px-4 py-2 text-xs font-semibold transition-colors ${
                  priceFilter === option.value
                    ? "border-brand-900 bg-brand-900 text-white"
                    : "border-line bg-card text-ink-600 hover:border-brand-500 hover:text-heading"
                }`}
              >
                {option.label}
              </button>
            ))}
          </div>
        </div>

        <label className="block">
          <span className="text-xs font-semibold uppercase tracking-[0.14em] text-ink-400">
            Sort by
          </span>
          <select
            value={sort}
            onChange={(event) => setSort(event.target.value as Sort)}
            aria-label="Sort products"
            className={`${fieldClass} mt-2 lg:w-48`}
          >
            <option value="featured">Featured (by category)</option>
            <option value="price-asc">Price: low to high</option>
            <option value="price-desc">Price: high to low</option>
            <option value="name">Name: A to Z</option>
          </select>
        </label>
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
        <p aria-live="polite" className="text-xs text-ink-400">
          Showing {results.length} of {products.length}{" "}
          {products.length === 1 ? "line" : "lines"}
        </p>
        {filtersActive && (
          <button
            type="button"
            onClick={clearFilters}
            className="text-xs font-semibold text-brand-700 underline decoration-accent-500 underline-offset-4 hover:text-heading"
          >
            Clear search and filters
          </button>
        )}
      </div>

      {results.length === 0 ? (
        <div className="mt-10 rounded-3xl border border-line bg-card px-6 py-12 text-center">
          <h2 className="text-xl font-light tracking-tight text-heading">
            Nothing matches that — yet.
          </h2>
          <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-ink-600">
            We print far more than the catalogue lists. Tell us the item and
            the occasion on the quote form below and we will price it.
          </p>
          <button
            type="button"
            onClick={clearFilters}
            className="mt-5 rounded-full bg-brand-900 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-brand-800"
          >
            Show all {products.length} lines
          </button>
        </div>
      ) : grouped ? (
        <>
          <nav aria-label="Categories" className="mt-8 flex flex-wrap gap-2">
            {categoryOrder.map((category) => (
              <a
                key={category}
                href={`#${category}`}
                className="rounded-full border border-line bg-card px-4 py-2 text-xs font-semibold text-ink-600 transition-colors hover:border-brand-500 hover:text-heading"
              >
                {categoryLabels[category]}
              </a>
            ))}
          </nav>

          {categoryOrder.map((category) => {
            const items = results.filter((product) => product.category === category);
            if (items.length === 0) return null;
            return (
              <div key={category} id={category} className="scroll-mt-24 pt-12">
                <div className="flex items-baseline justify-between border-b border-line pb-3">
                  <h2 className="text-2xl font-light tracking-tight text-heading">
                    {categoryLabels[category]}
                  </h2>
                  <p className="text-xs text-ink-400">
                    {items.length} {items.length === 1 ? "line" : "lines"}
                  </p>
                </div>
                <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                  {items.map((product) => (
                    <ProductCard key={product.id} product={product} />
                  ))}
                </div>
              </div>
            );
          })}
        </>
      ) : (
        <div className="pt-10">
          <div className="flex items-baseline justify-between border-b border-line pb-3">
            <h2 className="text-2xl font-light tracking-tight text-heading">
              Results
            </h2>
            <p className="text-xs text-ink-400">
              Quote-only lines sort last — they have no list price.
            </p>
          </div>
          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {results.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
