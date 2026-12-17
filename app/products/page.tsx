import type { Metadata } from "next";
import Link from "next/link";
import ProductCatalogue from "@/components/product-catalogue";
import QuoteForm from "@/components/quote-form";
import { products } from "@/data/products";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Catalogue & Prices | One Stop Garments",
  description:
    "Corporate shirts, suits, dresses, jackets and Maasai fleece, safety reflector jackets, overalls, dust coats, rain coats, scrubs, school, hotel and cabin crew uniforms, polyester caps, T-shirts, lesos, bandanas, head wraps and tote bags.",
  alternates: { canonical: "/products" },
};

export default function ProductsPage() {
  return (
    <>
      {/* Page hero */}
      <section className="bg-brand-950 text-white">
        <div className="mx-auto max-w-7xl px-5 pb-14 pt-20 sm:px-6 sm:pt-24">
          <p className="inline-flex items-center gap-3 font-mono text-[10px] font-bold uppercase tracking-[0.22em] text-accent-400">
            <span className="h-px w-7 bg-accent-400" aria-hidden />
            The catalogue
          </p>
          <h1 className="mt-5 max-w-3xl text-[clamp(2.4rem,5.5vw,4rem)] font-light leading-[1.0] tracking-[-0.02em]">
            {products.length} lines,{" "}
            <em className="font-serif font-normal italic text-accent-400">made to order.</em>
          </h1>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-ink-100/75">
            Indicative prices from our current rate card. Final cost depends on
            fabric, print method and quantity — send us the brief and we confirm
            it in writing.
          </p>
          <p className="mt-4 text-sm text-ink-100/50">
            Minimum run {site.minimumRun.toLocaleString()} pieces · {site.hours}
          </p>
        </div>
      </section>

      {/* Catalogue — sticky filter bar + product grids */}
      <div className="bg-card">
        <ProductCatalogue />
      </div>

      {/* Quote CTA */}
      <section className="bg-surface">
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-6 sm:py-20">
          <div className="grid gap-8 rounded-3xl bg-card p-6 sm:p-8 lg:grid-cols-2 lg:items-start">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-600">
                Not sure what fits?
              </p>
              <h2 className="mt-3 text-[clamp(1.8rem,3.4vw,2.6rem)] font-light leading-[1.1] tracking-tight text-heading">
                Tell us the budget and the{" "}
                <em className="font-serif italic text-accent-500">occasion.</em>
              </h2>
              <p className="mt-4 max-w-md text-sm leading-relaxed text-ink-600">
                We will suggest the mix that gets the most people branded for
                the money — and show you where your logo lands before anything
                is printed.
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
        </div>
      </section>
    </>
  );
}
