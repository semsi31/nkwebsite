import { BriefcaseBusiness, Factory, Sparkles, Utensils } from "lucide-react";
import type { LucideIcon } from "lucide-react";

const services: Array<{
  title: string;
  text: string;
  Icon: LucideIcon;
}> = [
  {
    title: "İşletmelere uygun ürün tedariği",
    text: "Kafe, restoran, otel, ofis ve kurumların günlük kullanımına uygun temizlik, hijyen ve sarf ürünlerini kategori bazlı sunuyoruz.",
    Icon: BriefcaseBusiness
  },
  {
    title: "Kullanım alanına göre ürün seçimi",
    text: "Mutfak, lavabo, zemin, ortak alan, oda temizliği veya personel kullanımı için ihtiyaca uygun ürün gruplarını belirlemenize yardımcı oluyoruz.",
    Icon: Utensils
  },
  {
    title: "Toplu ve düzenli ürün ihtiyacı",
    text: "Düzenli tüketimi olan işletmeler için çöp poşeti, kağıt ürünleri, deterjan, kova ve yardımcı temizlik ekipmanları gibi ürünlerde pratik tedarik desteği sağlıyoruz.",
    Icon: Factory
  },
  {
    title: "Sektöre göre çözüm yaklaşımı",
    text: "Otel, restoran, okul, fabrika, poliklinik, site yönetimi ve benzeri alanlarda kullanılan ürün gruplarını daha anlaşılır şekilde sunuyoruz.",
    Icon: Sparkles
  }
];

export default async function ServicesPage() {
  return (
    <section className="bg-gradient-to-b from-white via-slate-50 to-slate-100 py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="w-full rounded-[2rem] border border-white/70 bg-gradient-to-br from-white via-cyan-50/40 to-emerald-50/40 p-10 shadow-sm md:p-12">
          <p className="inline-flex rounded-full bg-cyan-100 px-3 py-1 text-xs font-semibold text-cyan-700">Hizmetlerimiz</p>
          <h1 className="mt-4 max-w-4xl text-4xl font-semibold tracking-tight text-slate-950 md:text-5xl">
            İşletmenize uygun temizlik ve hijyen ürünleri
          </h1>
          <p className="mt-5 max-w-3xl leading-8 text-slate-600">
            NK Hijyen olarak kafe, restoran, otel, okul, ofis, fabrika, poliklinik ve benzeri işletmelerin günlük temizlik ihtiyaçlarına uygun ürün grupları sunuyoruz.
          </p>
        </div>

      <div className="mt-8 grid gap-8 md:grid-cols-2">
        {services.map((item) => {
          const Icon = item.Icon;

          return (
            <article
              className="group relative overflow-hidden rounded-3xl border border-white/60 bg-white/80 p-8 shadow-[0_8px_30px_rgba(0,0,0,0.04)] backdrop-blur-sm transition-all duration-300 after:absolute after:left-0 after:right-0 after:top-0 after:h-px after:bg-gradient-to-r after:from-transparent after:via-cyan-200 after:to-transparent after:opacity-60 hover:-translate-y-1 hover:shadow-[0_12px_40px_rgba(0,0,0,0.08)]"
              key={item.title}
            >
              <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-cyan-100 to-emerald-100 text-cyan-700 shadow-inner transition-transform duration-300 group-hover:scale-105">
                <Icon aria-hidden="true" className="h-6 w-6" strokeWidth={1.8} />
              </div>
              <h2 className="text-xl font-semibold text-slate-900 md:text-2xl">{item.title}</h2>
              <p className="mt-2 leading-relaxed text-slate-600">
              {item.text}
              </p>
            </article>
          );
        })}
      </div>
      </div>
    </section>
  );
}
