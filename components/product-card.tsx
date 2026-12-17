import Image from "next/image";
import Link from "next/link";
import AddToQuoteButton from "@/components/add-to-quote-button";
import {
  formatPrice,
  productImage,
  productImageAlt,
  type Product,
} from "@/data/products";

type ProductCardProps = {
  product: Product;
  sizes?: string;
};

/*
  Clean portrait card matching the studio-shot style of the product images.
  3:4 aspect ratio so the model fills the frame correctly.
  Category badge, name, summary, price and quote button — nothing else.
*/
export default function ProductCard({
  product,
  sizes = "(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw",
}: ProductCardProps) {
  const hasPrice = product.priceFrom !== undefined;

  return (
    <div className="group flex flex-col overflow-hidden rounded-2xl border border-line bg-card transition-all duration-200 hover:-translate-y-1 hover:shadow-[0_16px_40px_-12px_rgba(52,20,89,0.18)]">

      {/* Image — portrait 3:4 to match studio shots */}
      <Link href={`/products/${product.id}`} className="block shrink-0">
        <div className="relative aspect-[3/4] overflow-hidden bg-[#efeae2]">
          <Image
            src={productImage(product)}
            alt={productImageAlt(product)}
            fill
            sizes={sizes}
            className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
          />
        </div>
      </Link>

      {/* Body */}
      <div className="flex flex-1 flex-col p-4">
        <Link href={`/products/${product.id}`} className="block flex-1">
          <h3 className="text-base font-semibold leading-snug tracking-tight text-heading transition-colors group-hover:text-brand-700">
            {product.name}
          </h3>
          <p className="mt-1.5 text-xs leading-relaxed text-ink-600 line-clamp-2">
            {product.summary}
          </p>
        </Link>

        {/* Footer */}
        <div className="mt-3 flex items-center justify-between gap-2 border-t border-line pt-3">
          <div>
            <p className={`text-sm font-semibold ${hasPrice ? "text-heading" : "text-ink-400"}`}>
              {formatPrice(product)}
            </p>
            {product.minimumQuantity !== undefined && (
              <p className="mt-0.5 font-mono text-[9px] uppercase tracking-[0.08em] text-ink-400">
                Min {product.minimumQuantity.toLocaleString()} pcs
              </p>
            )}
          </div>
          <AddToQuoteButton product={product} />
        </div>
      </div>
    </div>
  );
}
