const values = [
  {
    title: "Gaziantep merkezli hizmet",
    text: "Yerel ve ulaşılabilir bir firma yaklaşımıyla Gaziantep ve çevresindeki kurumsal müşterilere odaklanır."
  },
  {
    title: "Endüstriyel temizlik ve hijyen odağı",
    text: "Yoğun kullanıma sahip alanların temizlik, hijyen ve sarf ürün ihtiyaçlarını kategori bazlı sunar."
  },
  {
    title: "Kurumsal müşterilere uygun yapı",
    text: "Otel, restoran, okul, fabrika, iş yeri ve kurumların toplu ürün taleplerine cevap verecek ürün deneyimi sağlar."
  },
  {
    title: "Şeffaf ürün inceleme",
    text: "Ürünler web sitesi ve dijital katalog üzerinde açıklama, kategori ve görsel bilgileriyle incelenebilir."
  }
];

export default function AboutPage() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="rounded-[2rem] bg-gradient-to-br from-cyan-700 to-emerald-500 p-8 text-white shadow-2xl shadow-cyan-700/20 md:p-10">
          <p className="text-sm font-semibold uppercase tracking-wide text-cyan-100">Hakkımızda</p>
          <h1 className="mt-4 text-3xl font-bold md:text-5xl">
            Gaziantep merkezli endüstriyel temizlik ürünleri firması
          </h1>
          <p className="mt-5 leading-8 text-cyan-50/90">
            NK Hijyen, işletmelerin ve kurumların temizlik ürünü ihtiyaçlarını net, güven veren ve ürün odaklı bir deneyimle sunar.
          </p>
        </div>
        <div className="rounded-[2rem] border border-white bg-white/90 p-8 shadow-lg shadow-slate-200/70 md:p-10">
          <p className="leading-8 text-slate-600">
            Endüstriyel temizlik ve hijyen ürünleri alanında kurumsal müşterilere hizmet veren firma yapısı; ürünleri kategori, detay sayfası ve dijital katalog üzerinden anlaşılır biçimde sunar. Amaç, müşterilerin ihtiyaç duyduğu ürünü hızlıca inceleyebilmesi ve teklif ya da bilgi talepleri için kolayca iletişime geçebilmesidir.
          </p>
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {values.map((item) => (
              <article className="rounded-3xl bg-slate-50 p-5 transition duration-300 hover:-translate-y-1 hover:shadow-xl" key={item.title}>
                <h2 className="font-semibold text-slate-950">{item.title}</h2>
                <p className="mt-2 text-sm leading-6 text-slate-600">{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
