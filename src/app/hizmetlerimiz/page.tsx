import { SafeImage } from "@/components/ui/SafeImage";
import { PageHeader } from "@/components/common/PageHeader";
import { getActiveServices } from "@/lib/supabase/services";
import type { Service } from "@/types/service";

type ServiceCard = {
  id: string;
  title: string;
  short_description: string | null;
  description: string | null;
  image_url: string | null;
};

const fallbackServices: ServiceCard[] = [
  {
    id: "hotel-restaurant-hijyen",
    title: "Otel ve restoran hijyen çözümleri",
    short_description: "Konaklama ve yeme-içme alanlarında düzenli hijyen ihtiyacına uygun ürün grupları.",
    description: null,
    image_url: null
  },
  {
    id: "kafe-isletme-temizlik",
    title: "Kafe ve işletme temizlik ürünleri",
    short_description: "Günlük kullanım, ortak alan ve mutfak temizliği için pratik tedarik çözümleri.",
    description: null,
    image_url: null
  },
  {
    id: "okul-kurum-tedarik",
    title: "Okul ve kurum tedarik çözümleri",
    short_description: "Yoğun kullanımlı kurumsal alanlar için kağıt, deterjan ve yardımcı ekipman tedariki.",
    description: null,
    image_url: null
  },
  {
    id: "fabrika-endustriyel-urunler",
    title: "Fabrika ve endüstriyel alan ürünleri",
    short_description: "Üretim, depo ve personel alanlarında ihtiyaç duyulan endüstriyel hijyen ürünleri.",
    description: null,
    image_url: null
  },
  {
    id: "saglik-alani-hijyen",
    title: "Poliklinik ve sağlık alanı hijyen ürünleri",
    short_description: "Temizlik standardının kritik olduğu sağlık alanları için seçilmiş ürün grupları.",
    description: null,
    image_url: null
  },
  {
    id: "toplu-tuketim-tedarik",
    title: "Toplu tüketim ürün tedariği",
    short_description: "Düzenli tüketilen sarf ve temizlik ürünleri için sürdürülebilir tedarik desteği.",
    description: null,
    image_url: null
  }
];

async function loadServices(): Promise<ServiceCard[]> {
  try {
    const services = await getActiveServices();

    if (services.length === 0) {
      return fallbackServices;
    }

    return services.map((service: Service) => ({
      id: service.id,
      title: service.title,
      short_description: service.short_description,
      description: service.description,
      image_url: service.image_url
    }));
  } catch {
    return fallbackServices;
  }
}

export default async function ServicesPage() {
  const services = await loadServices();

  return (
    <section className="px-4 py-6 sm:px-6 sm:py-8 lg:px-8 lg:py-10">
      <div className="mx-auto max-w-7xl">
        <PageHeader
          eyebrow="Hizmetlerimiz"
          title="İşletmenize uygun hijyen çözümleri"
        />

        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3 xl:gap-6">
          {services.map((service) => (
            <article
              className="group flex h-full flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-cyan-100/70"
              key={service.id}
            >
              <div className="aspect-[4/3] overflow-hidden bg-gradient-to-br from-cyan-50 via-white to-emerald-50">
                <SafeImage
                  alt={service.title}
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  fallbackClassName="flex h-full w-full items-center justify-center bg-gradient-to-br from-cyan-100 via-white to-emerald-100 text-3xl font-black text-cyan-700"
                  src={service.image_url}
                />
              </div>
              <div className="flex flex-1 flex-col p-5 sm:p-6">
                <h2 className="text-lg font-bold tracking-tight text-slate-950 sm:text-xl">{service.title}</h2>
                {service.short_description ? (
                  <p className="mt-3 flex-1 text-sm leading-7 text-slate-600">{service.short_description}</p>
                ) : null}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
