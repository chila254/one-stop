import type { Metadata } from "next";
import Link from "next/link";
import ProductCard from "@/components/product-card";
import QuoteForm from "@/components/quote-form";
import {
  categoryLabels,
  filterByCategory,
  products,
  type ProductCategory,
} from "@/data/products";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Catalogue & Prices | One Stop Garments",
  description:
    "Printed caps, t-shirts, hoodies, lessos, tote bags, vehicle branding and street poles — with indicative prices and minimum quantities.",
  alternates: { canonical: "/products" },
};

const categoryOrder: ProductCategory[] = [
  "apparel",
  "headwear",
  "accessories",
  "outdoor",
  "vehicle",
];

export default function ProductsPage() {
  return (
    <>
      <section className="bg-brand-950 text-white">
        <div className="mx-auto max-w-6xl px-5 pb-16 pt-20 sm:pt-24">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-accent-500">
            The catalogue
          </p>
          <h1 className="mt-4 max-w-3xl text-[clamp(2.2rem,5vw,3.8rem)] font-light leading-[1.02] tracking-tight">
            {products.length} lines, <em className="font-serif italic text-accent-500">priced up front.</em>
          </h1>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-ink-100/80">
            Indicative prices from our current rate card, with minimum order
            quantities. Final cost depends on fabric, print method and quantity
            — send us the brief and we will confirm it in writing.
          </p>
          <p className="mt-6 text-sm text-ink-100/60">
            Minimum run {site.minimumRun.toLocaleString()} pieces ·{" "}
            {site.hours}
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-16 sm:py-20">
        <nav aria-label="Categories" className="flex flex-wrap gap-2">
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
          const items = filterByCategory(category);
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

        <div className="mt-16 grid gap-8 rounded-3xl bg-card p-6 sm:p-8 lg:grid-cols-[1fr_1fr] lg:items-start">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-600">
              Not sure what fits?
            </p>
            <h2 className="mt-3 text-[clamp(1.8rem,3.4vw,2.6rem)] font-light leading-[1.1] tracking-tight text-heading">
              Tell us the budget and the{" "}
              <em className="font-serif italic text-accent-500">occasion.</em>
            </h2>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-ink-600">
              We will suggest the mix that gets the most people branded for the
              money — and show you where your logo lands before anything is
              printed.
            </p>
            <Link
              href="/campaign"
              className="mt-6 inline-block text-sm font-semibold text-brand-700 underline decoration-accent-500 underline-offset-4 hover:text-heading"
            >
              Planning a campaign? See the campaign page →
            </Link>
          </div>
          <QuoteForm />
        </div>
      </section>
    </>
  );
}
