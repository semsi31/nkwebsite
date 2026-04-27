import Link from "next/link";
import { getAdminCategories } from "@/lib/supabase/categories";
import { getAdminHeroSlides } from "@/lib/supabase/heroSlides";
import { getAdminProducts } from "@/lib/supabase/products";

async function loadDashboardStats() {
  try {
    const [categories, products, heroSlides] = await Promise.all([
      getAdminCategories(),
      getAdminProducts(),
      getAdminHeroSlides()
    ]);

    return {
      activeProducts: products.filter((product) => product.is_active).length,
      catalogProducts: products.filter((product) => product.show_in_catalog).length,
      categories: categories.length,
      heroSlides: heroSlides.length,
      products: products.length
    };
  } catch {
    return {
      activeProducts: 0,
      catalogProducts: 0,
      categories: 0,
      heroSlides: 0,
      products: 0
    };
  }
}

const statLabels = [
  { key: "categories", label: "Kategori sayısı" },
  { key: "products", label: "Ürün sayısı" },
  { key: "activeProducts", label: "Aktif ürün" },
  { key: "catalogProducts", label: "Katalog ürünü" },
  { key: "heroSlides", label: "Slider sayısı" }
] as const;

const quickLinks = [
  { href: "/admin/products", label: "Yeni ürün ekle", text: "Ürün yönetimine git" },
  { href: "/admin/categories", label: "Yeni kategori ekle", text: "Kategori yönetimine git" },
  { href: "/admin/hero-slides", label: "Yeni slider ekle", text: "Slider yönetimine git" },
  { href: "/urunler", label: "Ürünleri görüntüle", text: "Public ürün sayfası" },
  { href: "/katalog", label: "Kataloğu görüntüle", text: "Public katalog sayfası" }
];

export default async function AdminPage() {
  const stats = await loadDashboardStats();

  return (
    <section className="space-y-5">
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <p className="text-sm font-semibold uppercase tracking-wide text-cyan-700">Dashboard</p>
        <h2 className="mt-2 text-2xl font-bold text-slate-950">Yönetim Özeti</h2>
        <p className="mt-2 text-sm text-slate-600">
          Site içeriğinin güncel durumunu hızlıca takip edin.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
        {statLabels.map((item) => (
          <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm" key={item.key}>
            <p className="text-sm font-semibold text-slate-500">{item.label}</p>
            <p className="mt-3 text-3xl font-black text-slate-950">{stats[item.key]}</p>
          </article>
        ))}
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <h2 className="text-lg font-bold text-slate-950">Hızlı İşlemler</h2>
        <p className="mt-1 text-sm text-slate-500">Sık kullanılan yönetim ekranlarına hızlıca geçin.</p>
        <div className="mt-4 grid gap-3 md:grid-cols-2 xl:grid-cols-5">
          {quickLinks.map((item) => (
            <Link
              className="rounded-2xl border border-slate-200 bg-slate-50 p-4 transition hover:-translate-y-0.5 hover:border-cyan-200 hover:bg-cyan-50"
              href={item.href}
              key={item.href}
            >
              <span className="block text-sm font-bold text-slate-950">{item.label}</span>
              <span className="mt-1 block text-xs text-slate-500">{item.text}</span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
