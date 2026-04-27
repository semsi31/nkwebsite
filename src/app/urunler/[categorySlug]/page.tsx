import Link from "next/link";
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
    <section className="px-4 py-10 sm:px-6 lg:px-8">
      <div className="mx-auto mb-8 max-w-7xl overflow-hidden rounded-[2.5rem] border border-white bg-gradient-to-br from-cyan-50 via-white to-emerald-50 p-8 shadow-xl shadow-slate-200/70 md:p-10">
        <p className="text-sm font-semibold uppercase tracking-wide text-cyan-700">
          Ürün kategorisi
        </p>
        <h1 className="mt-3 text-3xl font-bold text-slate-950 md:text-5xl">
          {category?.name ?? "Kategori bulunamadı"}
        </h1>
        <p className="mt-4 max-w-3xl leading-8 text-slate-600">
          {category?.description ??
            "Bu kategori pasif olabilir veya henüz yayında olmayabilir."}
        </p>
      </div>

      <div className="mx-auto mb-8 max-w-7xl rounded-[2rem] border border-white bg-white/90 p-4 shadow-lg shadow-slate-200/60 md:p-5">
        <div className="mb-4 flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-sm font-bold uppercase tracking-wide text-cyan-700">Diğer kategoriler</p>
            <p className="mt-1 text-sm text-slate-500">Kategori değiştirerek ürün grupları arasında gezinin.</p>
          </div>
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
        emptyMessage="Bu kategoride gösterilecek aktif ürün bulunamadı."
        products={products}
      />
    </section>
  );
}
