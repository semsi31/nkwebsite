import Image from "next/image";

export function Footer() {
  return (
    <footer className="mt-16 border-t border-white/70 bg-slate-950 text-white">
      <div className="mx-auto grid max-w-6xl gap-8 px-6 py-10 md:grid-cols-[1.5fr_1fr_1fr]">
        <div>
          <div className="flex items-center gap-3">
            <Image
              alt="NK Hijyen"
              className="h-10 w-10 rounded-2xl object-contain"
              height={40}
              src="/logo.jpg"
              width={40}
            />
            <span>
              <span className="block font-semibold">NK Hijyen</span>
              <span className="block text-xs text-slate-400">Endüstriyel temizlik ürünleri</span>
            </span>
          </div>
          <p className="mt-4 max-w-md text-sm leading-6 text-slate-300">
            Gaziantep merkezli endüstriyel temizlik ve hijyen ürünleri için kurumsal, ürün odaklı tedarik deneyimi.
          </p>
        </div>
        <div>
          <h2 className="text-sm font-semibold text-cyan-200">Kurumsal</h2>
          <p className="mt-4 text-sm leading-6 text-slate-300">
            Otel, restoran, okul, fabrika, iş yeri ve kurumların temizlik ürünü ihtiyaçlarına odaklanır.
          </p>
        </div>
        <div>
          <h2 className="text-sm font-semibold text-cyan-200">Katalog</h2>
          <p className="mt-4 text-sm leading-6 text-slate-300">
            Aktif ve katalogda gösterilen ürünler public katalogda yer alır.
          </p>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto max-w-6xl px-6 py-5 text-sm text-slate-400">
          © {new Date().getFullYear()} NK Hijyen. Tüm hakları saklıdır.
        </div>
      </div>
    </footer>
  );
}
