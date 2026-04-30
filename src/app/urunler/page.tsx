import Link from "next/link";
import { PageHeader } from "@/components/common/PageHeader";
import { ProductGrid } from "@/components/products/ProductGrid";
import { getActiveCategories } from "@/lib/supabase/categories";
import { getActiveProducts } from "@/lib/supabase/products";
import type { Category } from "@/types/category";
import type { Product } from "@/types/product";

type ProductsPageData = {
  products: Product[];
  categories: Category[];
};

async function loadProductsPageData(): Promise<ProductsPageData> {
  try {
    const [products, categories] = await Promise.all([getActiveProducts(), getActiveCategories()]);

    return { products, categories };
  } catch {
    return { products: [], categories: [] };
  }
}

function getCategoryNames(categories: Category[]): Record<string, string> {
  return Object.fromEntries(categories.map((category) => [category.id, category.name]));
}

function filterProductsByActiveCategories(products: Product[], categories: Category[]): Product[] {
  const activeCategoryIds = new Set(categories.map((category) => category.id));

  return products.filter((product) => activeCategoryIds.has(product.category_id));
}

export default async function ProductsPage() {
  const { products, categories } = await loadProductsPageData();
  const visibleProducts = filterProductsByActiveCategories(products, categories);

  return (
    <section className="px-4 py-6 sm:px-6 sm:py-8 lg:px-8 lg:py-10">
      <div className="mx-auto max-w-7xl">
        <PageHeader
          description="Endüstriyel temizlik ve hijyen ürün gruplarını kategoriye göre inceleyin."
          eyebrow="Ürünlerimiz"
          title="Kurumsal temizlik ürünleri"
        />
      </div>

      <div className="mx-auto mb-6 max-w-7xl rounded-2xl border border-slate-200 bg-white p-4 shadow-sm md:p-5">
        {categories.length > 0 ? (
          <div className="flex gap-2 overflow-x-auto pb-2">
            {categories.map((category) => (
              <Link
                className="shrink-0 rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-bold text-slate-700 transition hover:border-cyan-300 hover:bg-cyan-50 hover:text-cyan-800"
                href={`/urunler/${category.slug}`}
                key={category.id}
              >
                {category.name}
              </Link>
            ))}
          </div>
        ) : null}
      </div>

      <ProductGrid categoryNames={getCategoryNames(categories)} products={visibleProducts} />
    </section>
  );
}
