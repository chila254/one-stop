import { notFound } from "next/navigation";
import ProductForm from "@/components/admin/product-form";
import { getAdminProduct } from "@/lib/products";

export const instant = false;

type Props = { params: Promise<{ id: string }> };

export default async function EditProductPage({ params }: Props) {
  const { id } = await params;
  const product = await getAdminProduct(id);
  if (!product) notFound();

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-light tracking-tight text-heading">
        Edit product
      </h1>
      <ProductForm
        mode="edit"
        id={product.id}
        initial={{
          slug: product.slug,
          name: product.name,
          summary: product.summary,
          detail: product.detail,
          category: product.category,
          imageUrl: product.imageUrl,
          imageAlt: product.imageAlt,
          sortOrder: product.sortOrder,
          published: product.published,
        }}
      />
    </div>
  );
}