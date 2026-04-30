import { EmptyProductState } from "@/components/products/EmptyProductState";
import { ProductCard } from "@/components/products/ProductCard";
import type { Product } from "@/types/product";

type ProductGridProps = {
  products: Product[];
  categoryNames?: Record<string, string>;
};

export function ProductGrid({
  products,
  categoryNames = {}
}: ProductGridProps) {
  if (products.length === 0) {
    return <EmptyProductState />;
  }

  return (
    <div className="mx-auto grid max-w-7xl auto-rows-fr gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
      {products.map((product) => (
        <ProductCard
          categoryName={categoryNames[product.category_id] ?? "Ürün"}
          key={product.id}
          product={product}
        />
      ))}
    </div>
  );
}
