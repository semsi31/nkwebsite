import Link from "next/link";
import { BookOpen, Boxes, ChartNoAxesColumnIncreasing, Eye, Images, Layers3, PackagePlus, PlusCircle } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { getAdminCategories } from "@/lib/supabase/categories";
import { getAdminHeroSlides } from "@/lib/supabase/heroSlides";
import { getAdminProducts } from "@/lib/supabase/products";

type DashboardIcon = LucideIcon;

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
  {
    description: "Yayında veya taslak tüm kategoriler",
    Icon: Layers3,
    key: "categories",
    label: "Kategori sayısı",
    tone: "bg-cyan-50 text-cyan-700"
  },
  {
    description: "Admin panelde kayıtlı tüm ürünler",
    Icon: Boxes,
    key: "products",
    label: "Ürün sayısı",
    tone: "bg-emerald-50 text-emerald-700"
  },
  {
    description: "Public tarafta görüntülenen ürünler",
    Icon: ChartNoAxesColumnIncreasing,
    key: "activeProducts",
    label: "Aktif ürün",
    tone: "bg-cyan-50 text-cyan-700"
  },
  {
    description: "Katalog içinde gösterilen ürünler",
    Icon: BookOpen,
    key: "catalogProducts",
    label: "Katalog ürünü",
    tone: "bg-slate-50 text-slate-700"
  },
  {
    description: "Ana sayfa hero alanındaki slaytlar",
    Icon: Images,
    key: "heroSlides",
    label: "Slider sayısı",
    tone: "bg-emerald-50 text-emerald-700"
  }
] as const;

const quickLinks = [
  {
    href: "/admin/products",
    Icon: PackagePlus,
    label: "Yeni ürün ekle",
    text: "Ürün yönetimine git",
    tone: "bg-cyan-50 text-cyan-700"
  },
  {
    href: "/admin/categories",
    Icon: PlusCircle,
    label: "Yeni kategori ekle",
    text: "Kategori yönetimine git",
    tone: "bg-emerald-50 text-emerald-700"
  },
  {
    href: "/admin/hero-slides",
    Icon: Images,
    label: "Yeni slider ekle",
    text: "Slider yönetimine git",
    tone: "bg-cyan-50 text-cyan-700"
  },
  {
    href: "/urunler",
    Icon: Eye,
    label: "Ürünleri görüntüle",
    text: "Public ürün sayfası",
    tone: "bg-slate-50 text-slate-700"
  },
  {
    href: "/katalog",
    Icon: BookOpen,
    label: "Kataloğu görüntüle",
    text: "Public katalog sayfası",
    tone: "bg-emerald-50 text-emerald-700"
  }
];

export default async function AdminPage() {
  const stats = await loadDashboardStats();

  return (
    <section className="mx-auto max-w-7xl space-y-6">
      <div className="relative overflow-hidden rounded-[28px] border border-white/10 bg-gradient-to-br from-slate-950 via-slate-900 to-cyan-950 p-6 text-white shadow-md shadow-slate-950/10 sm:p-8">
        <div className="pointer-events-none absolute -right-20 -top-20 h-56 w-56 rounded-full bg-cyan-300/10 blur-3xl" />
        <div className="pointer-events-none absolute bottom-0 left-1/3 h-28 w-64 rounded-full bg-white/5 blur-3xl" />
        <div className="relative max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-cyan-200">Dashboard</p>
          <h2 className="mt-3 text-2xl font-bold tracking-tight text-white sm:text-3xl">Yönetim Özeti</h2>
          <p className="mt-3 text-sm leading-6 text-slate-200">
            Site içeriğinin güncel durumunu hızlıca takip edin ve sık kullanılan yönetim ekranlarına tek yerden ulaşın.
          </p>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-5">
        {statLabels.map((item) => {
          const Icon: DashboardIcon = item.Icon;

          return (
            <article
              className="group relative overflow-hidden rounded-[24px] border border-slate-100 bg-white p-6 shadow-sm transition duration-200 hover:-translate-y-0.5 hover:border-cyan-100 hover:shadow-md"
              key={item.key}
            >
              <span className="pointer-events-none absolute -right-8 -top-8 h-24 w-24 rounded-full bg-slate-50 transition group-hover:bg-cyan-50/70" />
              <div className="relative flex items-start justify-between gap-4">
                <div>
                  <span className={`flex h-11 w-11 items-center justify-center rounded-2xl ${item.tone}`}>
                    <Icon aria-hidden="true" className="h-5 w-5" />
                  </span>
                  <p className="mt-5 text-sm font-semibold text-slate-500">{item.label}</p>
                  <p className="mt-3 text-3xl font-bold tracking-tight text-slate-950">{stats[item.key]}</p>
                  <p className="mt-2 text-xs leading-5 text-slate-500">{item.description}</p>
                </div>
                <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-cyan-200" />
              </div>
            </article>
          );
        })}
      </div>

      <div className="rounded-[28px] border border-slate-100 bg-white p-5 shadow-sm sm:p-6">
        <h2 className="text-lg font-bold text-slate-950">Hızlı İşlemler</h2>
        <p className="mt-1 text-sm text-slate-500">Sık kullanılan yönetim ekranlarına hızlıca geçin.</p>
        <div className="mt-5 grid gap-3 md:grid-cols-2 xl:grid-cols-5">
          {quickLinks.map((item) => {
            const Icon: DashboardIcon = item.Icon;

            return (
              <Link
                className="group flex min-h-40 flex-col rounded-2xl border border-slate-100 bg-white p-4 shadow-sm transition duration-200 hover:-translate-y-0.5 hover:border-cyan-200 hover:shadow-md"
                href={item.href}
                key={item.href}
              >
                <span className={`flex h-10 w-10 items-center justify-center rounded-2xl ${item.tone}`}>
                  <Icon aria-hidden="true" className="h-4 w-4" />
                </span>
                <span className="mt-4 block text-sm font-bold text-slate-950">{item.label}</span>
                <span className="mt-1 block text-xs leading-5 text-slate-500">{item.text}</span>
                <span className="mt-auto pt-5 text-xs font-bold text-cyan-700 transition group-hover:translate-x-1">Git →</span>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
