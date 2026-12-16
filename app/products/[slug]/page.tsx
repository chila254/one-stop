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

/** Tells Next which product pages exist, so they are built once, statically. */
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

/*
  Reading `params` is URL data, and with Cache Components that read must
  happen inside a Suspense boundary — otherwise Next cannot show the page
  shell instantly and warns in development. The boundary below keeps the
  navigation instant; the fallback almost never shows because every product
  page is prerendered by generateStaticParams.
*/
export default function ProductPage({ params }: ProductPageProps) {
  return (
    <Suspense fallback={<ProductFallback />}>
      <ProductDetail params={params} />
    </Suspense>
  );
}

function ProductFallback() {
  return (
    <section className="bg-surface">
      <div className="mx-auto max-w-7xl animate-pulse px-5 py-20">
        <div className="h-3 w-24 rounded bg-line" />
        <div className="mt-4 h-10 w-64 rounded bg-line" />
        <div className="mt-6 aspect-[4/3] max-w-xl rounded-3xl bg-line" />
      </div>
    </section>
  );
}

async function ProductDetail({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = getProductById(slug);

  if (product === undefined) {
    notFound();
  }

  /* Same category first, topped up with other lines so the row is never
     half empty. `filter` + `slice` keeps it a pure function of the data. */
  const related = products
    .filter((item) => item.id !== product.id && item.category === product.category)
    .concat(products.filter((item) => item.id !== product.id && item.category !== product.category))
    .slice(0, 3);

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
    { label: "Decoration", value: "Digital printing, full colour" },
    { label: "Delivery", value: "Nationwide, or collect in Nairobi" },
  ];

  /* Product schema so Google can show the price range in results. Only
     emitted when there is a real price — never invent one for quote-only
     items. */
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
      {
        "@type": "ListItem",
        position: 3,
        name: product.name,
        item: `/products/${product.id}`,
      },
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

      <section className="border-b border-line bg-surface">
        <div className="mx-auto max-w-7xl px-5 py-14 sm:py-20">
          <nav aria-label="Breadcrumb" className="text-xs font-medium text-ink-400">
            <ol className="flex flex-wrap items-center gap-2">
              <li>
                <Link href="/" className="hover:text-heading">Home</Link>
              </li>
              <li aria-hidden="true">/</li>
              <li>
                <Link href="/products" className="hover:text-heading">Products</Link>
              </li>
              <li aria-hidden="true">/</li>
              <li className="text-ink-600">{product.name}</li>
            </ol>
          </nav>

          <div className="mt-8 grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-start">
            <div>
              <p className="inline-flex items-center gap-3 font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-brand-600">
                <span className="h-px w-7 bg-accent-500" aria-hidden />
                {categoryLabels[product.category]}
              </p>
              <h1 className="mt-4 text-[clamp(2.3rem,4.8vw,3.8rem)] font-light leading-[1.02] tracking-[-0.02em] text-heading">
                {product.name}
              </h1>
              <p className="mt-5 max-w-xl text-lg leading-relaxed text-ink-600">
                {product.summary}
              </p>
              <div className="relative mt-7 aspect-[4/3] overflow-hidden rounded-[2rem] bg-[#e8e1d8]">
                <Image
                  src={productImage(product)}
                  alt={productImageAlt(product)}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 60vw"
                  className="object-cover"
                />
              </div>

              <p className="mt-7 max-w-xl text-base leading-relaxed text-ink-600">
                {product.detail}
              </p>

              <dl className="mt-10 divide-y divide-line border-y border-line">
                {specs.map((spec) => (
                  <div key={spec.label} className="flex justify-between gap-6 py-3.5">
                    <dt className="text-sm text-ink-400">{spec.label}</dt>
                    <dd className="text-right text-sm font-medium text-heading">
                      {spec.value}
                    </dd>
                  </div>
                ))}
              </dl>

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
            </div>

            <QuoteForm productId={product.id} className="lg:sticky lg:top-24" />
          </div>
        </div>
      </section>

      <section className="bg-card">
        <div className="mx-auto max-w-7xl px-5 py-16 sm:py-20">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 className="text-[clamp(1.8rem,3.4vw,2.6rem)] font-light tracking-tight text-heading">
              Ordered with <em className="font-serif italic text-accent-500">{product.name.toLowerCase()}.</em>
            </h2>
            <Link
              href="/products"
              className="text-sm font-semibold text-brand-700 underline decoration-accent-500 underline-offset-4 hover:text-heading"
            >
              See the full catalogue →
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
