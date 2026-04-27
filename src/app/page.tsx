import Link from "next/link";
import { HomeHeroSlider } from "@/components/home/HomeHeroSlider";
import { ProductGrid } from "@/components/products/ProductGrid";
import { fallbackSiteSettings, whatsappUrl } from "@/lib/contact";
import { getActiveCategories } from "@/lib/supabase/categories";
import { getActiveHeroSlides } from "@/lib/supabase/heroSlides";
import { getActiveProducts } from "@/lib/supabase/products";
import { getSiteSettings } from "@/lib/supabase/siteSettings";
import type { Category } from "@/types/category";
import type { HeroSlide } from "@/types/heroSlide";
import type { Product } from "@/types/product";
import type { SiteSettings } from "@/types/siteSettings";

type HomePageData = {
  categories: Category[];
  heroSlides: HeroSlide[];
  products: Product[];
  siteSettings: SiteSettings;
};

const trustItems = [
  {
    title: "Toplu alım ve kurumsal tedarik",
    text: "İşletme ve kurumların düzenli ürün ihtiyaçları için planlı ürün yönlendirmesi."
  },
  {
    title: "Endüstriyel kullanım odaklı ürünler",
    text: "Yoğun kullanıma sahip alanlar için temizlik, hijyen ve sarf ürün grupları."
  },
  {
    title: "Hızlı iletişim ve ürün danışmanlığı",
    text: "Ürün seçimi, kategori yönlendirmesi ve kurumsal ihtiyaçlar için hızlı geri dönüş."
  },
  {
    title: "Gaziantep merkezli hizmet",
    text: "Gaziantep ve çevresindeki işletmeler için yerel, ulaşılabilir ve güven veren yaklaşım."
  }
];

const homeWhatsappMessage = "Merhaba, endüstriyel temizlik ürünleri hakkında bilgi almak istiyorum.";

async function loadHomePageData(): Promise<HomePageData> {
  try {
    const [categories, heroSlides, products, siteSettings] = await Promise.all([
      getActiveCategories(),
      getActiveHeroSlides(),
      getActiveProducts(),
      getSiteSettings()
    ]);

    return { categories, heroSlides, products, siteSettings };
  } catch {
    return { categories: [], heroSlides: [], products: [], siteSettings: fallbackSiteSettings };
  }
}

function getCategoryNames(categories: Category[]): Record<string, string> {
  return Object.fromEntries(categories.map((category) => [category.id, category.name]));
}

export default async function HomePage() {
  const { categories, heroSlides, products, siteSettings } = await loadHomePageData();
  const featuredProducts = products.filter((product) => product.is_featured).slice(0, 4);
  const visibleProducts = (featuredProducts.length > 0 ? featuredProducts : products).slice(0, 4);

  return (
    <>
      <HomeHeroSlider slides={heroSlides} whatsappPhone={siteSettings.whatsapp_phone} />

      <section className="bg-white py-16 md:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
            <div className="max-w-3xl">
              <p className="text-sm font-semibold uppercase tracking-wide text-cyan-700">
                Ürün kategorileri
              </p>
              <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-950 md:text-4xl">
                Kurumsal temizlik ihtiyaçları için aktif ürün grupları
              </h2>
              <p className="mt-4 leading-7 text-slate-600">
                Kategoriler admin panelinden yönetilir; yalnızca yayındaki kategori kayıtları bu alanda gösterilir.
              </p>
            </div>
            <Link
              className="inline-flex w-fit rounded-full border border-cyan-200 bg-cyan-50 px-5 py-3 text-sm font-bold text-cyan-800 transition hover:border-cyan-300 hover:bg-cyan-100"
              href="/urunler"
            >
              Tüm ürünleri incele
            </Link>
          </div>

          {categories.length > 0 ? (
            <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
              {categories.slice(0, 8).map((category) => (
                <article
                  className="group flex min-h-64 flex-col rounded-[2rem] border border-slate-100 bg-slate-50 p-7 shadow-sm transition duration-300 hover:-translate-y-1 hover:bg-white hover:shadow-2xl hover:shadow-cyan-100"
                  key={category.id}
                >
                  <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-cyan-100 text-lg font-black text-cyan-800 transition group-hover:bg-cyan-700 group-hover:text-white">
                    {category.name.slice(0, 2).toLocaleUpperCase("tr-TR")}
                  </div>
                  <h3 className="text-lg font-bold text-slate-950">{category.name}</h3>
                  {category.description ? (
                    <p className="mt-3 line-clamp-3 text-sm leading-6 text-slate-600">
                      {category.description}
                    </p>
                  ) : null}
                  <Link
                    className="mt-auto inline-flex w-fit rounded-full bg-white px-4 py-2 text-sm font-bold text-cyan-800 shadow-sm transition group-hover:bg-cyan-700 group-hover:text-white"
                    href={`/urunler/${category.slug}`}
                  >
                    Ürünlere git
                  </Link>
                </article>
              ))}
            </div>
          ) : (
            <div className="mt-10 rounded-3xl border border-dashed border-cyan-200 bg-cyan-50/50 p-8 text-center text-slate-700">
              Yayındaki kategori bulunamadı.
            </div>
          )}
        </div>
      </section>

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
            categoryNames={getCategoryNames(categories)}
            emptyMessage="Yayında gösterilecek aktif ürün bulunamadı."
            products={visibleProducts}
          />
        </div>
      </section>

      <section className="bg-slate-950 py-16 text-white md:py-20">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-[1fr_0.7fr] lg:items-center lg:px-8">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wide text-cyan-300">
              Dijital katalog
            </p>
            <h2 className="mt-3 max-w-3xl text-3xl font-bold md:text-4xl">
              Ürünleri dijital katalog formatında inceleyin
            </h2>
            <p className="mt-5 max-w-2xl leading-8 text-cyan-50/80">
              Katalogda yalnızca aktif ve katalog görünürlüğü açık ürünler yer alır. Ürün ekleme, pasife alma veya silme işlemleri katalog görünümüne yansır.
            </p>
          </div>
          <div className="rounded-[2rem] border border-white/10 bg-white/10 p-6 shadow-2xl shadow-cyan-950/20 backdrop-blur">
            <p className="text-sm font-semibold text-cyan-100">Katalog deneyimi</p>
            <p className="mt-3 text-3xl font-black text-white">Flipbook katalog</p>
            <p className="mt-2 text-sm leading-6 text-cyan-50/80">Yayındaki aktif ürünler arasından katalog görünürlüğü açık olanlar gösterilir.</p>
            <Link
              className="mt-6 inline-flex rounded-full bg-cyan-500 px-7 py-3 text-sm font-bold text-white transition hover:bg-cyan-400"
              href="/katalog"
            >
              Kataloğu Gör
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-white py-16 md:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-wide text-emerald-700">
              Kurumsal güven
            </p>
            <h2 className="mt-3 text-3xl font-bold text-slate-950 md:text-4xl">
              B2B temizlik ürünü tedariğinde güven veren yaklaşım
            </h2>
          </div>
          <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            {trustItems.map((item) => (
              <article className="rounded-3xl border border-slate-100 bg-slate-50 p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:bg-white hover:shadow-xl" key={item.title}>
                <div className="mb-5 h-2 w-16 rounded-full bg-emerald-500" />
                <h3 className="text-lg font-bold text-slate-950">{item.title}</h3>
                <p className="mt-3 text-sm leading-6 text-slate-600">{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-gradient-to-br from-cyan-50 via-white to-emerald-50 py-16 md:py-20">
        <div className="mx-auto grid max-w-7xl gap-6 px-4 sm:px-6 lg:grid-cols-[1fr_1.1fr] lg:items-center lg:px-8">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wide text-cyan-700">
              İletişim
            </p>
            <h2 className="mt-3 max-w-3xl text-3xl font-bold text-slate-950 md:text-4xl">
              Kurumsal ürün talebiniz için hızlıca iletişime geçin
            </h2>
            <p className="mt-4 leading-7 text-slate-600">
              Telefon, WhatsApp ve konum bilgileri için iletişim sayfasını ziyaret edin; ürün danışmanlığı ve toplu alım taleplerinizi iletin.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-3">
            {["Telefon", "WhatsApp", "Konum"].map((item) => (
              <div className="rounded-3xl border border-white bg-white/90 p-5 shadow-lg shadow-slate-200/60" key={item}>
                <p className="text-sm font-bold uppercase tracking-wide text-cyan-700">{item}</p>
                <p className="mt-3 text-sm leading-6 text-slate-600">İletişim sayfasından ulaşın</p>
              </div>
            ))}
          </div>
          <div className="flex flex-wrap gap-3 lg:col-start-2">
            <a
              className="inline-flex w-fit rounded-full bg-emerald-600 px-7 py-3 text-sm font-bold text-white shadow-lg shadow-emerald-600/20 transition hover:bg-emerald-700"
              href={whatsappUrl(siteSettings.whatsapp_phone, homeWhatsappMessage)}
              rel="noopener noreferrer"
              target="_blank"
            >
              WhatsApp ile İletişime Geç
            </a>
            <Link
              className="inline-flex w-fit rounded-full border border-cyan-200 bg-white px-7 py-3 text-sm font-bold text-cyan-800 transition hover:bg-cyan-50"
              href="/iletisim"
            >
              İletişim Sayfasına Git
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
