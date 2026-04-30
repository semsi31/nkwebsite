"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { SiteLogo } from "@/components/common/SiteLogo";
import { phoneHref, whatsappUrl } from "@/lib/contact";
import type { Category } from "@/types/category";

type MobileMenuProps = {
  categories: Category[];
  isOpen: boolean;
  logoUrl?: string | null;
  onClose: () => void;
  phone?: string | null;
  whatsappPhone?: string | null;
};

const mobileNavItems = [
  { href: "/", label: "Ana Sayfa" },
  { href: "/katalog", label: "Katalog" },
  { href: "/hizmetlerimiz", label: "Hizmetlerimiz" },
  { href: "/hakkimizda", label: "Hakkımızda" },
  { href: "/iletisim", label: "İletişim" },
  { href: "/bize-ulasin", label: "Bize Ulaşın" }
];

const baseLinkClass =
  "flex min-h-12 items-center rounded-2xl px-4 text-base font-semibold transition";

export function MobileMenu({ categories, isOpen, logoUrl, onClose, phone, whatsappPhone }: MobileMenuProps) {
  const [isProductsOpen, setIsProductsOpen] = useState(false);
  const pathname = usePathname();
  const phoneLink = phoneHref(phone);
  const whatsappLink = whatsappUrl(whatsappPhone);

  function getLinkClass(href: string): string {
    const isActive = href === "/" ? pathname === href : pathname.startsWith(href);

    return `${baseLinkClass} ${
      isActive
        ? "bg-cyan-50 text-cyan-800 ring-1 ring-cyan-100"
        : "text-slate-800 hover:bg-slate-50 hover:text-cyan-800"
    }`;
  }

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    function closeOnEscape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setIsProductsOpen(false);
        onClose();
      }
    }

    document.addEventListener("keydown", closeOnEscape);

    return () => {
      document.body.style.overflow = originalOverflow;
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, [isOpen, onClose]);

  function closeMenu() {
    setIsProductsOpen(false);
    onClose();
  }

  return (
    <div
      aria-hidden={!isOpen}
      className={`fixed inset-0 z-50 lg:hidden ${isOpen ? "pointer-events-auto" : "pointer-events-none"}`}
    >
      <button
        aria-label="Menüyü kapat"
        className={`absolute inset-0 bg-slate-950/45 transition-opacity ${isOpen ? "opacity-100" : "opacity-0"}`}
        onClick={closeMenu}
        type="button"
      />

      <aside
        aria-label="Mobil menü"
        className={`absolute left-0 top-0 flex h-dvh w-[min(85vw,360px)] flex-col overflow-y-auto rounded-r-[28px] border-r border-white/70 bg-white p-5 shadow-2xl shadow-slate-950/25 transition-transform duration-300 ease-out ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between gap-4">
          <div className="flex min-w-0 items-center gap-3">
            <SiteLogo
              className="flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-2xl bg-white text-xs font-bold text-cyan-700 shadow-lg shadow-cyan-700/15 ring-1 ring-slate-100"
              imageClassName="h-full w-full object-cover object-center scale-[1.08]"
              logoUrl={logoUrl}
            />
            <div className="min-w-0">
              <p className="truncate text-base font-black tracking-tight text-slate-950">NK Hijyen</p>
              <p className="mt-0.5 truncate text-xs font-medium text-slate-500">Endüstriyel temizlik ürünleri</p>
            </div>
          </div>
          <button
            aria-label="Menüyü kapat"
            className="flex h-11 w-11 items-center justify-center rounded-2xl border border-slate-200 bg-white text-2xl leading-none text-slate-700 shadow-sm"
            onClick={closeMenu}
            type="button"
          >
            ×
          </button>
        </div>

        <nav className="mt-8 flex flex-1 flex-col gap-2" aria-label="Mobil ana menü">
          {mobileNavItems.slice(0, 1).map((item) => (
            <Link className={getLinkClass(item.href)} href={item.href} key={item.href} onClick={closeMenu}>
              {item.label}
            </Link>
          ))}

          <div>
            <button
              aria-expanded={isProductsOpen}
              className={`${baseLinkClass} w-full justify-between text-left ${
                pathname.startsWith("/urunler")
                  ? "bg-cyan-50 text-cyan-800 ring-1 ring-cyan-100"
                  : "text-slate-800 hover:bg-slate-50 hover:text-cyan-800"
              }`}
              onClick={() => setIsProductsOpen((value) => !value)}
              type="button"
            >
              Ürünlerimiz
              <span className={`transition-transform ${isProductsOpen ? "rotate-180" : ""}`}>⌄</span>
            </button>
            <div
              className={`grid transition-all duration-200 ${
                isProductsOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
              }`}
            >
              <div className="overflow-hidden">
                <div className="mt-2 rounded-3xl bg-slate-50 p-2">
                  <Link className={getLinkClass("/urunler")} href="/urunler" onClick={closeMenu}>
                    Tüm Ürünler
                  </Link>
                  {categories.map((category) => (
                    <Link
                      className={`flex min-h-11 items-center rounded-2xl px-4 text-sm font-semibold transition ${
                        pathname === `/urunler/${category.slug}`
                          ? "bg-white text-cyan-800 shadow-sm"
                          : "text-slate-600 hover:bg-white hover:text-cyan-800"
                      }`}
                      href={`/urunler/${category.slug}`}
                      key={category.id}
                      onClick={closeMenu}
                    >
                      {category.name}
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {mobileNavItems.slice(1).map((item) => (
            <Link className={getLinkClass(item.href)} href={item.href} key={item.href} onClick={closeMenu}>
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="mt-8 space-y-3 border-t border-slate-200 pt-5">
          {whatsappLink ? (
            <a
              className="flex min-h-[44px] w-full items-center justify-center rounded-2xl border border-emerald-200 bg-emerald-50 px-5 text-sm font-bold text-emerald-700"
              href={whatsappLink}
              onClick={closeMenu}
              rel="noopener noreferrer"
              target="_blank"
            >
              WhatsApp ile ulaş
            </a>
          ) : phoneLink ? (
            <a
              className="flex min-h-[44px] w-full items-center justify-center rounded-2xl border border-cyan-200 bg-cyan-50 px-5 text-sm font-bold text-cyan-800"
              href={phoneLink}
              onClick={closeMenu}
            >
              Telefonla ara
            </a>
          ) : null}
        </div>
      </aside>
    </div>
  );
}
