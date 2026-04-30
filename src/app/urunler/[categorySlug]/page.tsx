import Link from "next/link";
import { PageHeader } from "@/components/common/PageHeader";
import { ProductGrid } from "@/components/products/ProductGrid";
import { getActiveCategories, getCategoryBySlug } from "@/lib/supabase/categories";
import { getProductsByCategorySlug } from "@/lib/supabase/products";
import type { Category } from "@/types/category";
import type { Product } from "@/types/product";

type CategoryProductsPageProps = {
  params: Promise<{
    categorySlug: string;
  }>;
};

type CategoryProductsData = {
  category: Category | null;
  categories: Category[];
  products: Product[];
};

async function loadCategoryProducts(categorySlug: string): Promise<CategoryProductsData> {
  try {
    const [category, categories] = await Promise.all([
      getCategoryBySlug(categorySlug),
      getActiveCategories()
    ]);

    if (!category) {
      return { category: null, categories, products: [] };
    }

    const products = await getProductsByCategorySlug(categorySlug);

    return { category, categories, products };
  } catch {
    return { category: null, categories: [], products: [] };
  }
}

export default async function CategoryProductsPage({ params }: CategoryProductsPageProps) {
  const { categorySlug } = await params;
  const { category, categories, products } = await loadCategoryProducts(categorySlug);
  const categoryNames = category ? { [category.id]: category.name } : {};

  return (
    <section className="px-4 py-6 sm:px-6 sm:py-8 lg:px-8 lg:py-10">
      <div className="mx-auto max-w-7xl">
        <PageHeader
          description={
            category
              ? `${category.name} kategorisindeki aktif ürünleri inceleyin.`
              : "Bu kategori pasif olabilir veya henüz yayında olmayabilir."
          }
          eyebrow="Ürünlerimiz"
          title={category?.name ?? "Kategori ürünleri"}
        />
      </div>

      <div className="mx-auto mb-6 max-w-7xl rounded-2xl border border-slate-200 bg-white p-4 shadow-sm md:p-5">
        <div className="mb-3 flex justify-end">
          <Link
            className="inline-flex w-fit rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-bold text-slate-700 transition hover:border-cyan-300 hover:bg-cyan-50 hover:text-cyan-800"
            href="/urunler"
          >
            Tüm Ürünler
          </Link>
        </div>
        {categories.length > 0 ? (
          <div className="flex gap-2 overflow-x-auto pb-2">
            {categories.map((item) => {
              const isActive = item.slug === categorySlug;

              return (
                <Link
                  className={`shrink-0 rounded-full px-4 py-2 text-sm font-bold transition ${
                    isActive
                      ? "bg-cyan-700 text-white shadow-sm"
                      : "border border-slate-200 bg-white text-slate-700 hover:border-cyan-300 hover:bg-cyan-50 hover:text-cyan-800"
                  }`}
                  href={`/urunler/${item.slug}`}
                  key={item.id}
                >
                  {item.name}
                </Link>
              );
            })}
          </div>
        ) : null}
      </div>

      <ProductGrid
        categoryNames={categoryNames}
        products={products}
      />
    </section>
  );
}
