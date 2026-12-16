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

const categoryBadge = {
  corporate: "bg-brand-500 text-white",
  safety: "bg-leaf-500 text-brand-950",
  uniforms: "bg-accent-500 text-brand-950",
  political: "bg-brand-950 text-ink-100",
} as const;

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
    <div className="group flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-card transition-all duration-300 hover:-translate-y-1 hover:border-brand-500/25 hover:shadow-[0_20px_50px_-20px_rgba(52,20,89,0.25)]">
      <Link href={`/products/${product.id}`} className="flex flex-col">
        <div className="relative aspect-[4/3] overflow-hidden bg-[#efeae2]">
          <Image
            src={productImage(product)}
            alt={productImageAlt(product)}
            fill
            sizes={sizes}
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.045]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-brand-950/20 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
          <span
            className={`absolute left-4 top-4 rounded-full px-3 py-1.5 font-mono text-[9px] font-bold uppercase tracking-[0.16em] shadow-sm backdrop-blur ${categoryBadge[product.category]}`}
          >
            {categoryLabels[product.category]}
          </span>
        </div>

        <div className="px-5 pb-4 pt-5">
          <h3 className="text-[1.35rem] font-normal leading-tight tracking-tight text-heading transition-colors duration-200 group-hover:text-brand-700">
            {product.name}
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-ink-600">
            {product.summary}
          </p>
        </div>
      </Link>

      <div className="mt-auto flex items-end justify-between gap-4 border-t border-line/80 px-5 py-4">
        <div>
          <p className="text-sm font-semibold text-heading">
            {formatPrice(product)}
          </p>
          {product.minimumQuantity !== undefined && (
            <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.08em] text-ink-400">
              Min {product.minimumQuantity.toLocaleString()} pcs
            </p>
          )}
        </div>
        <AddToQuoteButton product={product} />
      </div>
    </div>
  );
}
