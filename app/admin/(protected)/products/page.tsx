import Link from "next/link";
import DeleteProductButton from "@/components/admin/delete-product-button";
import { getAllProductsAdmin } from "@/lib/products";

export const instant = false;

export default async function AdminProductsPage() {
  let products: Awaited<ReturnType<typeof getAllProductsAdmin>> = [];
  let error = false;
  try {
    products = await getAllProductsAdmin();
  } catch (e) {
    console.error(e);
    error = true;
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-light tracking-tight text-heading">
            Products{" "}
            <em className="font-serif italic text-brand-600">
              ({products.length})
            </em>
          </h1>
          <p className="mt-2 text-sm text-ink-600">
            Manage the public catalogue. Unpublished products are hidden.
          </p>
        </div>
        <Link
          href="/admin/products/new"
          className="rounded-full bg-accent-500 px-5 py-2.5 text-sm font-semibold text-brand-950 transition-colors hover:bg-accent-400"
        >
          Add product
        </Link>
      </div>

      {error && (
        <div className="rounded-2xl border border-line bg-card p-6 text-sm text-ink-600">
          The database could not be reached.
        </div>
      )}

      {products.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-line bg-card p-8 text-center">
          <p className="text-base font-semibold text-heading">No products yet.</p>
        </div>
      ) : (
        <ul className="space-y-3">
          {products.map((product) => (
            <li
              key={product.dbId}
              className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-line bg-card p-5"
            >
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <h2 className="text-lg font-semibold tracking-tight text-heading">
                    {product.name}
                  </h2>
                  <span
                    className={
                      product.published
                        ? "rounded-full bg-leaf-100 px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-leaf-900"
                        : "rounded-full bg-surface px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-ink-600"
                    }
                  >
                    {product.published ? "Published" : "Hidden"}
                  </span>
                </div>
                <p className="mt-1 font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-accent-600">
                  {product.category} · {product.id} · order {product.sortOrder}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-ink-600">
                  {product.summary}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <Link
                  href={`/admin/products/${product.dbId}`}
                  className="rounded-full border border-line px-4 py-1.5 text-xs font-semibold text-heading transition-colors hover:border-brand-500"
                >
                  Edit
                </Link>
                <DeleteProductButton id={product.dbId} name={product.name} />
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}