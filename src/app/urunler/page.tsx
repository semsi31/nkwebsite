import Link from "next/link";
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

export default async function ProductsPage() {
  const { products, categories } = await loadProductsPageData();

  return (
    <section className="px-4 py-10 sm:px-6 lg:px-8">
      <div className="mx-auto mb-8 max-w-7xl overflow-hidden rounded-[2.5rem] border border-white bg-gradient-to-br from-cyan-50 via-white to-emerald-50 p-8 shadow-xl shadow-slate-200/70 md:p-10">
        <p className="text-sm font-semibold uppercase tracking-wide text-cyan-700">
          Ürünlerimiz
        </p>
        <h1 className="mt-3 max-w-4xl text-3xl font-bold text-slate-950 md:text-5xl">
          Endüstriyel temizlik ürünleri ve hijyen çözümleri
        </h1>
        <p className="mt-4 max-w-3xl leading-8 text-slate-600">
          Gaziantep ve çevresindeki otel, restoran, okul, fabrika, iş yeri ve kurumlar için yayındaki ürün gruplarını inceleyin. Ürünlerde fiyat, sepet veya stok bilgisi gösterilmez; detay ve teklif talepleri iletişim üzerinden alınır.
        </p>
      </div>

      <div className="mx-auto mb-8 max-w-7xl rounded-[2rem] border border-white bg-white/90 p-4 shadow-lg shadow-slate-200/60 md:p-5">
        <div className="mb-4 flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-sm font-bold uppercase tracking-wide text-cyan-700">Kategoriye göre incele</p>
            <p className="mt-1 text-sm text-slate-500">Aktif kategorilerden birini seçerek ilgili ürünlere geçin.</p>
          </div>
          <Link
            className="inline-flex w-fit rounded-full bg-slate-950 px-4 py-2 text-sm font-bold text-white transition hover:bg-slate-800"
            href="/katalog"
          >
            Kataloğu Gör
          </Link>
        </div>
        {categories.length > 0 ? (
          <div className="flex gap-2 overflow-x-auto pb-2">
            <Link
              className="shrink-0 rounded-full bg-cyan-700 px-4 py-2 text-sm font-bold text-white shadow-sm"
              href="/urunler"
            >
              Tüm Ürünler
            </Link>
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

      <ProductGrid categoryNames={getCategoryNames(categories)} products={products} />
    </section>
  );
}
