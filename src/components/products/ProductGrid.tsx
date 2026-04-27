import { ProductCard } from "@/components/products/ProductCard";
import type { Product } from "@/types/product";

type ProductGridProps = {
  products: Product[];
  emptyMessage?: string;
  categoryNames?: Record<string, string>;
};

export function ProductGrid({
  products,
  emptyMessage = "Gösterilecek aktif ürün bulunamadı.",
  categoryNames = {}
}: ProductGridProps) {
  if (products.length === 0) {
    return (
      <div className="rounded-3xl border border-dashed border-cyan-200 bg-white/85 p-10 text-center shadow-sm">
        <div className="mx-auto mb-4 h-12 w-12 rounded-2xl bg-cyan-100" />
        <p className="font-medium text-slate-700">{emptyMessage}</p>
      </div>
    );
  }

  return (
    <div className="mx-auto grid max-w-7xl gap-6 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4">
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
