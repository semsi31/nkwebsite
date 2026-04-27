import { phoneHref, whatsappUrl } from "@/lib/contact";
import { getSiteSettings } from "@/lib/supabase/siteSettings";
import type { SiteSettings } from "@/types/siteSettings";

const servicesWhatsappMessage = "Merhaba, endüstriyel temizlik ürünleri hakkında bilgi almak istiyorum.";

async function loadSiteSettings(): Promise<SiteSettings | null> {
  try {
    return await getSiteSettings();
  } catch {
    return null;
  }
}

const services = [
  {
    title: "Endüstriyel temizlik ürün tedariği",
    text: "İşletme, kurum ve yoğun kullanımlı alanların temizlik ve hijyen ürün ihtiyaçları için kategori bazlı ürün tedariği."
  },
  {
    title: "Kurumsal ürün danışmanlığı",
    text: "Otel, restoran, okul, fabrika ve iş yerleri için kullanım alanına uygun ürün gruplarını belirleme desteği."
  },
  {
    title: "Toplu ürün tedariki",
    text: "Düzenli ürün ihtiyacı olan kurumsal müşteriler için toplu alım taleplerini iletişim üzerinden değerlendirme."
  },
  {
    title: "İhtiyaca uygun ürün yönlendirmesi",
    text: "Kullanım alanınızı ve tüketim yoğunluğunu değerlendirerek uygun ürün gruplarını birlikte belirleme."
  }
];

export default async function ServicesPage() {
  const siteSettings = await loadSiteSettings();

  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="rounded-[2rem] border border-white bg-white/90 p-8 shadow-lg shadow-slate-200/70 md:p-10">
        <p className="text-sm font-semibold uppercase tracking-wide text-cyan-700">Hizmetlerimiz</p>
        <h1 className="mt-3 max-w-4xl text-3xl font-bold text-slate-950 md:text-5xl">
          Kurumsal müşteriler için endüstriyel temizlik ürünü tedariği
        </h1>
        <p className="mt-4 max-w-3xl leading-8 text-slate-600">
          NK Hijyen, Gaziantep ve çevresindeki işletmelerin temizlik, hijyen ve sarf ürün ihtiyaçlarını ürün odaklı, anlaşılır ve kurumsal bir yaklaşımla sunar.
        </p>
      </div>

      <div className="mt-8 grid gap-5 md:grid-cols-2">
        {services.map((item) => (
          <article className="rounded-3xl border border-gray-100 bg-white/90 p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl" key={item.title}>
            <div className="mb-5 h-2 w-16 rounded-full bg-cyan-500" />
            <h2 className="text-xl font-bold text-slate-950">{item.title}</h2>
            <p className="mt-3 text-sm leading-6 text-slate-600">
              {item.text}
            </p>
          </article>
        ))}
      </div>

      <div className="mt-8 rounded-[2rem] bg-slate-950 p-8 text-white shadow-2xl shadow-slate-300/70 md:p-10">
        <h2 className="max-w-3xl text-2xl font-bold md:text-3xl">
          Kurumsal temizlik ihtiyaçlarınız için bizimle iletişime geçin
        </h2>
        <p className="mt-3 max-w-2xl leading-7 text-cyan-50/80">
          İşletmenize en uygun ürün gruplarını birlikte belirleyelim.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <a
            className="rounded-full bg-emerald-500 px-6 py-3 text-sm font-bold text-white transition hover:bg-emerald-400"
            href={whatsappUrl(siteSettings?.whatsapp_phone, servicesWhatsappMessage)}
            rel="noopener noreferrer"
            target="_blank"
          >
            WhatsApp ile iletişime geç
          </a>
          <a
            className="rounded-full border border-white/20 bg-white/10 px-6 py-3 text-sm font-bold text-white transition hover:bg-white/20"
            href={phoneHref(siteSettings?.phone)}
          >
            Telefonla ara
          </a>
        </div>
      </div>
    </section>
  );
}
