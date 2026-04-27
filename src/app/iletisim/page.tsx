import Link from "next/link";
import { createContactMessageAction } from "@/app/iletisim/actions";
import { ContactForm } from "@/components/contact/ContactForm";
import { whatsappUrl } from "@/lib/contact";
import { getSiteSettings } from "@/lib/supabase/siteSettings";
import type { SiteSettings } from "@/types/siteSettings";

const contactWhatsappMessage = "Merhaba, endüstriyel temizlik ürünleri hakkında bilgi almak istiyorum.";

function createContactItems(settings: SiteSettings) {
  return [
    {
    title: "Telefon",
    value: settings.phone,
    text: "Kurumsal ürün talepleri ve ürün danışmanlığı için telefonla bilgi alın."
  },
  {
    title: "WhatsApp",
    value: settings.whatsapp_phone ?? settings.phone,
    text: "Ürün grupları, katalog ve toplu alım talepleriniz için WhatsApp üzerinden hızlıca iletişime geçin."
  },
  {
    title: "E-posta",
    value: settings.email,
    text: "Ürün ve teklif taleplerinizi e-posta üzerinden de iletebilirsiniz."
  },
  {
    title: "Adres",
    value: settings.address,
    text: "Firma adresi ve harita bağlantısı ayarlar sayfasından yönetilir."
  }
  ];
}

async function loadSiteSettings(): Promise<SiteSettings> {
  try {
    return await getSiteSettings();
  } catch {
    return {
      id: null,
      phone: null,
      whatsapp_phone: null,
      email: null,
      address: null,
      google_maps_url: null,
      instagram_url: null,
      updated_at: null
    };
  }
}

export default async function ContactPage() {
  const settings = await loadSiteSettings();
  const contactItems = createContactItems(settings);

  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="rounded-[2rem] border border-white bg-white/90 p-8 shadow-lg shadow-slate-200/70 md:p-10">
        <p className="text-sm font-semibold uppercase tracking-wide text-cyan-700">İletişim</p>
        <h1 className="mt-3 max-w-4xl text-3xl font-bold text-slate-950 md:text-5xl">
          Ürün bilgisi, teklif ve kurumsal tedarik talepleri için iletişime geçin
        </h1>
        <p className="mt-4 max-w-3xl leading-8 text-slate-600">
          Endüstriyel temizlik ürünleri, hijyen çözümleri, dijital katalog ve toplu ürün talepleriniz için NK Hijyen ile iletişim kurabilirsiniz.
        </p>
      </div>

      <div className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
        {contactItems.map((item) => item.value ? (
          <article className="rounded-3xl border border-gray-100 bg-white/90 p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl" key={item.title}>
            <p className="text-sm font-semibold uppercase tracking-wide text-cyan-700">{item.title}</p>
            <p className="mt-3 text-lg font-bold text-slate-950">{item.value}</p>
            <p className="mt-3 text-sm leading-6 text-slate-600">{item.text}</p>
          </article>
        ) : null)}
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
        <div className="rounded-[2rem] bg-slate-950 p-8 text-white shadow-2xl shadow-slate-300/70">
          <p className="text-sm font-semibold uppercase tracking-wide text-cyan-200">İletişim CTA</p>
          <h2 className="mt-3 text-2xl font-bold">Ürün talebinizi iletin</h2>
          <p className="mt-3 leading-7 text-cyan-50/80">
            Kullanım alanınızı ve ihtiyaç duyduğunuz ürün grubunu paylaşarak teklif veya ürün bilgisi talep edebilirsiniz.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a
              className="rounded-full bg-emerald-500 px-6 py-3 text-sm font-bold text-white transition hover:bg-emerald-400"
              href={whatsappUrl(settings.whatsapp_phone, contactWhatsappMessage)}
              rel="noopener noreferrer"
              target="_blank"
            >
              WhatsApp ile İletişime Geç
            </a>
            <Link className="rounded-full border border-white/20 bg-white/10 px-6 py-3 text-sm font-bold text-white transition hover:bg-white/20" href="/katalog">
              Kataloğu Gör
            </Link>
            {settings.google_maps_url ? (
              <a
                className="rounded-full border border-white/20 bg-white/10 px-6 py-3 text-sm font-bold text-white transition hover:bg-white/20"
                href={settings.google_maps_url}
                rel="noopener noreferrer"
                target="_blank"
              >
                Haritada Gör
              </a>
            ) : null}
          </div>
        </div>
        <ContactForm onSubmit={createContactMessageAction} />
      </div>
    </section>
  );
}
