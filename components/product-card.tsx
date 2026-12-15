import Image from "next/image";
import Link from "next/link";
import AddToQuoteButton from "@/components/add-to-quote-button";
import {
  categoryLabels,
  formatPrice,
  productImage,
  productImageAlt,
  type Product,
} from "@/data/products";

type ProductCardProps = {
  product: Product;
  /** Larger photo on the catalogue page's first row. */
  sizes?: string;
};

/**
 * A single product tile. The photo and text link to the product's own
 * page; the footer stays outside that link so the "add to quote" button
 * is never nested inside an anchor.
 *
 * The photo sits in a fixed 4:3 frame so rows stay aligned even though the
 * source images have slightly different framing — a grid of mismatched
 * heights is the fastest way to make a catalogue look unfinished.
 */
export default function ProductCard({
  product,
  sizes = "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw",
}: ProductCardProps) {
  return (
    <div className="group flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-card transition-all duration-300 hover:-translate-y-1 hover:border-brand-500/30 hover:shadow-xl hover:shadow-brand-950/5">
      <Link href={`/products/${product.id}`} className="flex flex-col">
        <div className="relative aspect-[4/3] overflow-hidden bg-surface">
          <Image
            src={productImage(product)}
            alt={productImageAlt(product)}
            fill
            sizes={sizes}
            className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
          />
          <span className="absolute left-3 top-3 rounded-full bg-white/90 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-brand-800 backdrop-blur">
            {categoryLabels[product.category]}
          </span>
        </div>

        <div className="px-5 pb-5 pt-5">
          <h3 className="text-lg font-bold tracking-tight text-heading group-hover:text-brand-700">
            {product.name}
          </h3>
          <p className="mt-1.5 text-sm leading-relaxed text-ink-600">
            {product.summary}
          </p>
        </div>
      </Link>

      <div className="mt-auto flex items-end justify-between gap-3 border-t border-line px-5 py-4">
        <div>
          <p className="text-sm font-semibold text-heading">
            {formatPrice(product)}
          </p>
          {product.minimumQuantity !== undefined && (
            <p className="mt-0.5 text-xs text-ink-400">
              Min {product.minimumQuantity.toLocaleString()} pieces
            </p>
          )}
        </div>
        <AddToQuoteButton product={product} />
      </div>
    </div>
  );
}
