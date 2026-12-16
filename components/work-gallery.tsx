"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useQuoteBasket } from "@/components/quote-basket";
import { getProductById, type Product } from "@/data/products";
import {
  work,
  workCategoryLabels,
  type WorkCategory,
  type WorkItem,
} from "@/data/work";

type Filter = WorkCategory | "all";

/*
  The filter lives in the browser because it is a view preference, not a
  page: clicking a chip should not reload the page or lose the scroll
  position. Everything else on the site stays server-rendered.
*/
const filters: { value: Filter; label: string }[] = [
  { value: "all", label: "All work" },
  ...(Object.keys(workCategoryLabels) as WorkCategory[]).map((value) => ({
    value,
    label: workCategoryLabels[value],
  })),
];

export default function WorkGallery() {
  const { addKit } = useQuoteBasket();
  const [filter, setFilter] = useState<Filter>("all");
  /* The photo open in the lightbox, or null when it is closed. */
  const [zoom, setZoom] = useState<WorkItem | null>(null);

  const visible =
    filter === "all" ? work : work.filter((item) => item.category === filter);

  /* Esc closes the lightbox, and the page behind it does not scroll. */
  useEffect(() => {
    if (zoom === null) return;
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") setZoom(null);
    }
    window.addEventListener("keydown", onKey);
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = previous;
    };
  }, [zoom]);

  return (
    <div>
      <div className="flex flex-wrap gap-2" role="group" aria-label="Filter work by sector">
        {filters.map((option) => {
          const active = option.value === filter;
          return (
            <button
              key={option.value}
              type="button"
              onClick={() => setFilter(option.value)}
              aria-pressed={active}
              className={`rounded-full border px-4 py-2 text-xs font-semibold transition-colors ${
                active
                  ? "border-brand-900 bg-brand-900 text-white"
                  : "border-line bg-card text-ink-600 hover:border-brand-500 hover:text-heading"
              }`}
            >
              {option.label}
            </button>
          );
        })}
      </div>

      <p aria-live="polite" className="mt-4 text-xs text-ink-400">
        Showing {visible.length} {visible.length === 1 ? "project" : "projects"}
      </p>

      <div className="mt-6 grid gap-6 md:grid-cols-2">
        {visible.map((item) => (
          <article
            key={item.slug}
            className="group overflow-hidden rounded-3xl border border-line bg-card transition-shadow hover:shadow-xl hover:shadow-brand-950/5"
          >
            <button
              type="button"
              onClick={() => setZoom(item)}
              aria-label={`Enlarge photo: ${item.title}`}
              className="relative block aspect-[16/10] w-full cursor-zoom-in overflow-hidden bg-brand-950"
            >
              <Image
                src={item.image}
                alt={item.alt}
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-contain transition-opacity duration-700 group-hover:opacity-90"
              />
              <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-brand-800 backdrop-blur">
                {workCategoryLabels[item.category]}
              </span>
            </button>

            <div className="p-6">
              <h2 className="text-xl font-bold tracking-tight text-heading">
                {item.title}
              </h2>
              <p className="mt-1 text-sm font-medium text-accent-600">
                {item.outcome}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-ink-600">
                {item.description}
              </p>

              <ul className="mt-5 flex flex-wrap gap-2">
                {item.products.map((id) => {
                  const product = getProductById(id);
                  if (product === undefined) return null;
                  return (
                    <li key={id}>
                      <Link
                        href={`/products/${id}`}
                        className="inline-block rounded-full border border-line px-3 py-1 text-xs font-medium text-ink-600 transition-colors hover:border-brand-500 hover:text-heading"
                      >
                        {product.name}
                      </Link>
                    </li>
                  );
                })}
              </ul>

              <div className="mt-5 flex flex-wrap items-center gap-3 border-t border-line pt-4">
                <button
                  type="button"
                  aria-label={`Order this kit: add the ${item.products.length} products from ${item.title} to your quote basket`}
                  onClick={() =>
                    addKit(
                      item.products
                        .map((id) => getProductById(id))
                        .filter((product): product is Product => product !== undefined),
                    )
                  }
                  className="rounded-full bg-accent-500 px-5 py-2.5 text-xs font-semibold text-brand-950 transition-colors hover:bg-accent-400"
                >
                  Order this kit
                </button>
                <p className="text-xs leading-relaxed text-ink-400">
                  Adds {item.products.length}{" "}
                  {item.products.length === 1 ? "line" : "lines"} at minimum
                  quantities — adjust sizes and quantities in the basket.
                </p>
              </div>
            </div>
          </article>
        ))}
      </div>

      {zoom !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={zoom.title}
          onClick={() => setZoom(null)}
          className="fixed inset-0 z-[60] flex items-center justify-center bg-brand-950/90 p-4 backdrop-blur-sm sm:p-8"
        >
          <button
            type="button"
            onClick={() => setZoom(null)}
            aria-label="Close photo"
            className="absolute right-5 top-5 flex size-10 items-center justify-center rounded-full bg-white/10 text-xl text-white transition-colors hover:bg-white/25"
          >
            ×
          </button>
          <figure
            onClick={(event) => event.stopPropagation()}
            className="w-full max-w-4xl overflow-hidden rounded-2xl bg-card"
          >
            <div className="relative aspect-[16/10] w-full bg-brand-950">
              <Image
                src={zoom.image}
                alt={zoom.alt}
                fill
                sizes="(max-width: 1024px) 100vw, 900px"
                className="object-contain"
              />
            </div>
            <figcaption className="px-5 py-4">
              <p className="text-base font-bold text-heading">{zoom.title}</p>
              <p className="mt-1 text-sm text-ink-600">{zoom.alt}</p>
            </figcaption>
          </figure>
        </div>
      )}
    </div>
  );
}
