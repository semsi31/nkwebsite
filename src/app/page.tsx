import Link from "next/link";
import { CatalogPreviewCard } from "@/components/home/CatalogPreviewCard";
import { HomeHeroSlider } from "@/components/home/HomeHeroSlider";
import { ProductGrid } from "@/components/products/ProductGrid";
import { getActiveCategories } from "@/lib/supabase/categories";
import { getActiveHeroSlides } from "@/lib/supabase/heroSlides";
import { getActiveProducts } from "@/lib/supabase/products";
import type { Category } from "@/types/category";
import type { HeroSlide } from "@/types/heroSlide";
import type { Product } from "@/types/product";

type HomePageData = {
  categories: Category[];
  heroSlides: HeroSlide[];
  products: Product[];
};

async function loadHomePageData(): Promise<HomePageData> {
  try {
    const [categories, heroSlides, products] = await Promise.all([
      getActiveCategories(),
      getActiveHeroSlides(),
      getActiveProducts()
    ]);

    return { categories, heroSlides, products };
  } catch {
    return { categories: [], heroSlides: [], products: [] };
  }
}

function getCategoryNames(categories: Category[]): Record<string, string> {
  return Object.fromEntries(categories.map((category) => [category.id, category.name]));
}

export default async function HomePage() {
  const { categories, heroSlides, products } = await loadHomePageData();
  const featuredProducts = products.filter((product) => product.is_featured);
  const visibleProducts = featuredProducts.length > 0 ? featuredProducts : products;
  const categoryNames = getCategoryNames(categories);

  return (
    <>
      <HomeHeroSlider slides={heroSlides} />

      <section className="bg-gradient-to-br from-cyan-50 via-white to-emerald-50 py-16 md:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
            <div className="max-w-3xl">
              <p className="text-sm font-semibold uppercase tracking-wide text-emerald-700">
                Öne çıkan ürünler
              </p>
              <h2 className="mt-3 text-3xl font-bold text-slate-950 md:text-4xl">
                Endüstriyel kullanım için seçili aktif ürünler
              </h2>
              <p className="mt-4 leading-7 text-slate-600">
                Ürün kartları görsel, kategori, ürün adı ve varsa kısa açıklama bilgisiyle listelenir.
              </p>
            </div>
            <Link
              className="inline-flex w-fit rounded-full bg-slate-950 px-5 py-3 text-sm font-bold text-white transition hover:bg-slate-800"
              href="/urunler"
            >
              Ürünleri İncele
            </Link>
          </div>

          <ProductGrid
            categoryNames={categoryNames}
            products={visibleProducts}
          />
        </div>
      </section>

      <section className="relative overflow-hidden bg-gradient-to-br from-[#020817] via-[#061A2F] to-[#082F3A] py-16 text-white lg:min-h-[620px] lg:py-24">
        <div className="pointer-events-none absolute -left-28 top-16 h-72 w-72 rounded-full bg-cyan-400/15 blur-3xl" />
        <div className="pointer-events-none absolute right-0 top-1/2 h-96 w-96 -translate-y-1/2 rounded-full bg-cyan-300/12 blur-3xl" />
        <div className="relative mx-auto grid max-w-7xl gap-12 px-4 text-center sm:px-6 lg:min-h-[428px] lg:grid-cols-2 lg:items-center lg:gap-16 lg:px-8 lg:text-left">
          <div className="mx-auto max-w-xl lg:mx-0">
            <p className="text-xs font-semibold uppercase tracking-widest text-cyan-300">
              DİJİTAL KATALOG
            </p>
            <h2 className="mt-4 max-w-xl text-3xl font-bold leading-tight md:text-5xl md:leading-tight">
              Dijital Kataloğumuzu Keşfedin
            </h2>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-cyan-50/80 md:text-lg">
              Ürün gruplarımızı sayfa çevirme deneyimiyle inceleyin. Temizlik çözümlerimizi teknik detaylarıyla interaktif katalog üzerinden keşfedin.
            </p>
            <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row sm:justify-center lg:justify-start">
              <Link
                className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-cyan-400 to-emerald-400 px-7 py-3 text-sm font-bold text-slate-950 shadow-lg shadow-cyan-500/20 transition duration-200 hover:scale-[1.03] hover:shadow-cyan-400/35"
                href="/katalog"
              >
                Kataloğu İncele
                <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>
          <CatalogPreviewCard />
        </div>
      </section>

    </>
  );
}
