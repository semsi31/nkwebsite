import Link from "next/link";
import { SiteLogo } from "@/components/common/SiteLogo";
import { InstagramIcon } from "@/components/ui/InstagramIcon";
import { phoneHref } from "@/lib/contact";
import { getSiteSettings } from "@/lib/supabase/siteSettings";
import type { SiteSettings } from "@/types/siteSettings";

const corporateLinks = [
  { href: "/", label: "Ana Sayfa" },
  { href: "/urunler", label: "Ürünlerimiz" },
  { href: "/katalog", label: "Katalog" },
  { href: "/hizmetlerimiz", label: "Hizmetlerimiz" },
  { href: "/hakkimizda", label: "Hakkımızda" },
  { href: "/iletisim", label: "İletişim" },
  { href: "/bize-ulasin", label: "Bize Ulaşın" }
];

async function loadSiteSettings(): Promise<SiteSettings | null> {
  try {
    return await getSiteSettings();
  } catch {
    return null;
  }
}

export async function Footer() {
  const settings = await loadSiteSettings();
  const phoneLink = phoneHref(settings?.phone);

  return (
    <footer className="border-t border-slate-800 bg-[#020817] text-white">
      <div className="mx-auto grid max-w-7xl gap-7 px-4 py-7 text-center sm:px-8 lg:grid-cols-[1.35fr_0.85fr_1.35fr] lg:gap-20 lg:text-left">
        <div>
          <div className="flex items-center justify-center gap-3 lg:justify-start">
            <SiteLogo
              className="flex h-[3.25rem] w-[3.25rem] items-center justify-center overflow-hidden rounded-2xl bg-slate-900 text-xs font-bold text-cyan-300 shadow-lg shadow-cyan-950"
              imageClassName="w-full h-full object-cover object-center scale-[1.08]"
              logoUrl={settings?.logo_url}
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
            {settings?.instagram_url ? (
              <a
                aria-label="Instagram sosyal medya"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-700 text-xs font-bold uppercase text-gray-400 transition duration-200 hover:border-cyan-400 hover:text-cyan-400"
                href={settings.instagram_url}
                rel="noopener noreferrer"
                target="_blank"
              >
                <InstagramIcon className="h-4 w-4" strokeWidth={1.8} />
              </a>
            ) : null}
          </div>
        </div>

        <div>
          <h2 className="text-sm font-semibold text-white">Kurumsal</h2>
          <nav className="mt-3 flex flex-col gap-2">
            {corporateLinks.map((link) => (
              <Link
                className="flex min-h-[36px] items-center justify-center text-sm text-gray-400 transition duration-200 hover:translate-x-1 hover:text-cyan-400 lg:justify-start"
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
            {settings?.address ? <p>📍 {settings.address}</p> : null}
            {settings?.phone && phoneLink ? (
              <p>
                📞{" "}
                <a className="transition duration-200 hover:text-cyan-400" href={phoneLink}>
                  {settings.phone}
                </a>
              </p>
            ) : null}
            {settings?.email ? (
              <p>
                ✉️{" "}
                <a className="transition duration-200 hover:text-cyan-400" href={`mailto:${settings.email}`}>
                  {settings.email}
                </a>
              </p>
            ) : null}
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
