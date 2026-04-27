import Image from "next/image";
import Link from "next/link";

const corporateLinks = [
  { href: "/", label: "Ana Sayfa" },
  { href: "/urunler", label: "Ürünlerimiz" },
  { href: "/katalog", label: "Katalog" },
  { href: "/hizmetlerimiz", label: "Hizmetlerimiz" },
  { href: "/hakkimizda", label: "Hakkımızda" },
  { href: "/iletisim", label: "İletişim" }
];

export function Footer() {
  return (
    <footer className="border-t border-slate-800 bg-[#020817] text-white">
      <div className="mx-auto grid max-w-7xl gap-8 px-6 py-7 text-center sm:px-8 lg:grid-cols-[1.35fr_0.85fr_1.35fr] lg:gap-20 lg:text-left">
        <div>
          <div className="flex items-center justify-center gap-3 lg:justify-start">
            <Image
              alt="NK Hijyen"
              className="h-12 w-12 rounded-2xl object-contain shadow-lg shadow-cyan-950"
              height={48}
              src="/logo.jpg"
              width={48}
            />
            <span>
              <span className="block text-lg font-semibold">NK Hijyen</span>
              <span className="block text-xs text-gray-400">Endüstriyel temizlik ürünleri</span>
            </span>
          </div>
          <p className="mx-auto mt-3 max-w-sm text-sm leading-6 text-gray-400 lg:mx-0">
            Endüstriyel temizlik ve hijyen ürünlerinde kurumsal çözüm ortağınız.
          </p>
          <div className="mt-3 space-y-1 text-sm text-gray-400">
            {["Güvenilir ürünler", "Profesyonel çözümler", "Kurumsal hizmet"].map((item) => (
              <p className="flex items-center justify-center gap-2 lg:justify-start" key={item}>
                <span className="text-cyan-400">✔</span>
                {item}
              </p>
            ))}
          </div>
          <div className="mt-3 flex justify-center gap-3 lg:justify-start">
            {["in", "ig", "fb"].map((item) => (
              <a
                aria-label={`${item} sosyal medya`}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-700 text-xs font-bold uppercase text-gray-400 transition duration-200 hover:border-cyan-400 hover:text-cyan-400"
                href="#"
                key={item}
              >
                {item}
              </a>
            ))}
          </div>
        </div>

        <div>
          <h2 className="text-sm font-semibold text-white">Kurumsal</h2>
          <nav className="mt-3 flex flex-col gap-1.5">
            {corporateLinks.map((link) => (
              <Link
                className="text-sm text-gray-400 transition duration-200 hover:translate-x-1 hover:text-cyan-400"
                href={link.href}
                key={link.href}
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>

        <div>
          <h2 className="text-sm font-semibold text-white">İletişim</h2>
          <div className="mt-3 space-y-1.5 text-sm leading-6 text-gray-400">
            <p>📍 Göktürk Mahallesi 150150 nolu Cadde 4.Organize Sanayi Bölgesi Şehitkamil/Gaziantep</p>
            <p>📞 0534 304 11 31</p>
            <p>✉️ nk.hijyen@hotmail.com</p>
          </div>
        </div>
      </div>

      <div className="border-t border-slate-800">
        <div className="mx-auto max-w-7xl px-6 py-3 text-center text-sm text-gray-400 sm:px-8 lg:text-left">
          <p>© {new Date().getFullYear()} NK Hijyen. Tüm hakları saklıdır.</p>
        </div>
      </div>
    </footer>
  );
}
