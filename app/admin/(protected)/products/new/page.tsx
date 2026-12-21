import ProductForm from "@/components/admin/product-form";

export const instant = false;

export default function NewProductPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-light tracking-tight text-heading">
        New product
      </h1>
      <ProductForm mode="create" />
    </div>
  );
}