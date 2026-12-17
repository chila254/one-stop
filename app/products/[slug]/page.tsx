import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import AddToQuoteButton from "@/components/add-to-quote-button";
import ProductCard from "@/components/product-card";
import QuoteForm from "@/components/quote-form";
import {
  categoryLabels,
  formatPrice,
  getProductById,
  productImage,
  productImageAlt,
  products,
} from "@/data/products";
import { baseUrl } from "@/lib/base-url";
import { site } from "@/data/site";

type ProductPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return products.map((product) => ({ slug: product.id }));
}

export async function generateMetadata({
  params,
}: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductById(slug);

  if (product === undefined) {
    return { title: "Product not found" };
  }

  return {
    title: `${product.name} in Kenya — ${formatPrice(product)} | One Stop Garments`,
    description: `${product.summary} ${product.detail}`.slice(0, 200),
    alternates: { canonical: `/products/${product.id}` },
    openGraph: {
      title: `${product.name} — One Stop Garments`,
      description: product.summary,
      images: [{ url: productImage(product), alt: productImageAlt(product) }],
    },
  };
}

export default function ProductPage({ params }: ProductPageProps) {
  return (
    <Suspense fallback={<ProductFallback />}>
      <ProductDetail params={params} />
    </Suspense>
  );
}

function ProductFallback() {
  return (
    <div className="bg-surface">
      <div className="mx-auto max-w-7xl animate-pulse px-5 py-20">
        <div className="h-3 w-24 rounded bg-line" />
        <div className="mt-4 h-10 w-64 rounded bg-line" />
        <div className="mt-6 aspect-[16/9] rounded-3xl bg-line" />
      </div>
    </div>
  );
}

/* Per-category colour accents used in the detail page hero. */
const categoryAccent: Record<string, { gradient: string; badge: string; badgeText: string }> = {
  corporate: {
    gradient: "from-brand-950/90 via-brand-950/50 to-transparent",
    badge: "bg-brand-900 text-white",
    badgeText: "text-accent-400",
  },
  safety: {
    gradient: "from-leaf-900/90 via-leaf-900/50 to-transparent",
    badge: "bg-leaf-600 text-brand-950",
    badgeText: "text-leaf-300",
  },
  uniforms: {
    gradient: "from-brand-950/90 via-brand-950/50 to-transparent",
    badge: "bg-accent-500 text-brand-950",
    badgeText: "text-accent-400",
  },
  political: {
    gradient: "from-brand-950/90 via-brand-950/50 to-transparent",
    badge: "bg-brand-950 text-white",
    badgeText: "text-accent-400",
  },
};

async function ProductDetail({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = getProductById(slug);

  if (product === undefined) {
    notFound();
  }

  const related = products
    .filter((item) => item.id !== product.id && item.category === product.category)
    .concat(products.filter((item) => item.id !== product.id && item.category !== product.category))
    .slice(0, 3);

  const accent = categoryAccent[product.category] ?? categoryAccent.corporate;

  const specs = [
    { label: "Category", value: categoryLabels[product.category] },
    { label: "Price", value: formatPrice(product) },
    {
      label: "Minimum order",
      value:
        product.minimumQuantity !== undefined
          ? `${product.minimumQuantity.toLocaleString()} pieces`
          : "No fixed minimum — ask us",
    },
    { label: "Decoration", value: "Logo application available on request" },
    { label: "Delivery", value: "Nationwide or collect in Nairobi" },
  ];

  const productSchema = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.detail,
    category: categoryLabels[product.category],
    brand: { "@type": "Brand", name: site.name },
    image: `${baseUrl}${productImage(product)}`,
    ...(product.priceFrom !== undefined
      ? {
          offers: {
            "@type": "AggregateOffer",
            priceCurrency: "KES",
            lowPrice: product.priceFrom,
            ...(product.priceTo !== undefined ? { highPrice: product.priceTo } : {}),
            availability: "https://schema.org/InStock",
          },
        }
      : {}),
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "/" },
      { "@type": "ListItem", position: 2, name: "Products", item: "/products" },
      { "@type": "ListItem", position: 3, name: product.name, item: `/products/${product.id}` },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      {/* ── HERO ── full-bleed image with overlaid headline */}
      <section className="relative isolate overflow-hidden">
        {/* Full-bleed product image */}
        <div className="relative aspect-[16/7] min-h-[280px] w-full sm:aspect-[16/6] lg:aspect-[16/5]">
          <Image
            src={productImage(product)}
            alt={productImageAlt(product)}
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
          {/* Left-to-right gradient so text is readable */}
          <div
            className={`absolute inset-0 bg-gradient-to-r ${accent.gradient}`}
          />
          {/* Bottom fade into page background */}
          <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-surface to-transparent" />
        </div>

        {/* Text overlay */}
        <div className="absolute inset-0 flex flex-col justify-end">
          <div className="mx-auto w-full max-w-7xl px-5 pb-8 sm:px-6 sm:pb-12">
            {/* Breadcrumb */}
            <nav aria-label="Breadcrumb" className="mb-4 text-xs font-medium text-white/60">
              <ol className="flex flex-wrap items-center gap-2">
                <li><Link href="/" className="hover:text-white">Home</Link></li>
                <li aria-hidden="true">/</li>
                <li><Link href="/products" className="hover:text-white">Products</Link></li>
                <li aria-hidden="true">/</li>
                <li className="text-white/80">{product.name}</li>
              </ol>
            </nav>

            <span
              className={`inline-flex items-center rounded-full px-3 py-1.5 font-mono text-[9px] font-bold uppercase tracking-[0.16em] ${accent.badge}`}
            >
              {categoryLabels[product.category]}
            </span>

            <h1 className="mt-3 max-w-2xl font-serif text-[clamp(2.2rem,5vw,3.8rem)] font-normal leading-[1.0] tracking-tight text-white">
              {product.name}
            </h1>
            <p className={`mt-2 font-mono text-sm font-semibold ${accent.badgeText}`}>
              {formatPrice(product)}
              {product.minimumQuantity !== undefined && (
                <span className="ml-3 font-normal text-white/60">
                  · min {product.minimumQuantity.toLocaleString()} pcs
                </span>
              )}
            </p>
          </div>
        </div>
      </section>

      {/* ── BODY ── summary + specs + quote form */}
      <section className="bg-surface">
        <div className="mx-auto max-w-7xl px-5 py-12 sm:px-6 sm:py-16">
          <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-start">

            {/* Left: summary, specs, actions */}
            <div>
              <p className="text-lg leading-relaxed text-ink-600">{product.summary}</p>
              <p className="mt-4 text-base leading-relaxed text-ink-600">{product.detail}</p>

              {/* Spec table */}
              <dl className="mt-8 divide-y divide-line overflow-hidden rounded-2xl border border-line bg-card">
                {specs.map((spec) => (
                  <div
                    key={spec.label}
                    className="flex items-baseline justify-between gap-6 px-5 py-3.5"
                  >
                    <dt className="shrink-0 text-sm text-ink-400">{spec.label}</dt>
                    <dd className="text-right text-sm font-medium text-heading">{spec.value}</dd>
                  </div>
                ))}
              </dl>

              {/* Action buttons */}
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <AddToQuoteButton product={product} />
                <Link
                  href="/#contact"
                  className="rounded-full bg-brand-900 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-brand-800"
                >
                  Visit or call us
                </Link>
                <Link
                  href="/campaign"
                  className="rounded-full border border-line bg-card px-6 py-3 text-sm font-semibold text-heading transition-colors hover:border-brand-500"
                >
                  Campaign pricing
                </Link>
              </div>

              {/* Trust strip */}
              <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2">
                {[
                  "Made in Nairobi",
                  "Logo application on request",
                  "Packed by size",
                  "Delivered nationwide",
                ].map((point) => (
                  <li key={point} className="flex items-center gap-2 text-xs font-medium text-ink-400">
                    <span className="size-1.5 rounded-full bg-accent-500" aria-hidden />
                    {point}
                  </li>
                ))}
              </ul>
            </div>

            {/* Right: quote form — sticky on desktop */}
            <QuoteForm productId={product.id} className="lg:sticky lg:top-24" />
          </div>
        </div>
      </section>

      {/* ── RELATED PRODUCTS ── */}
      <section className="bg-card">
        <div className="mx-auto max-w-7xl px-5 py-14 sm:px-6 sm:py-18">
          <div className="flex flex-wrap items-end justify-between gap-4 border-b border-line pb-5">
            <h2 className="font-serif text-[clamp(1.6rem,3vw,2.4rem)] font-normal tracking-tight text-heading">
              Ordered with{" "}
              <em className="italic text-accent-500">{product.name.toLowerCase()}</em>
            </h2>
            <Link
              href="/products"
              className="text-sm font-semibold text-brand-700 underline decoration-accent-500 underline-offset-4 hover:text-heading"
            >
              Full catalogue →
            </Link>
          </div>

          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((item) => (
              <ProductCard key={item.id} product={item} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
