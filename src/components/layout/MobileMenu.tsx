"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { phoneHref, whatsappUrl } from "@/lib/contact";
import type { Category } from "@/types/category";

type MobileMenuProps = {
  categories: Category[];
  isOpen: boolean;
  onClose: () => void;
  phone?: string | null;
  whatsappPhone?: string | null;
};

const mobileNavItems = [
  { href: "/", label: "Ana Sayfa" },
  { href: "/katalog", label: "Katalog" },
  { href: "/hizmetlerimiz", label: "Hizmetlerimiz" },
  { href: "/hakkimizda", label: "Hakkımızda" },
  { href: "/iletisim", label: "İletişim" }
];

const linkClass =
  "flex min-h-[44px] items-center rounded-2xl px-4 text-base font-semibold text-slate-800 transition hover:bg-cyan-50 hover:text-cyan-800";

export function MobileMenu({ categories, isOpen, onClose, phone, whatsappPhone }: MobileMenuProps) {
  const [isProductsOpen, setIsProductsOpen] = useState(false);
  const phoneLink = phoneHref(phone);
  const whatsappLink = whatsappUrl(whatsappPhone);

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
        className={`absolute right-0 top-0 flex h-dvh w-full max-w-[22rem] flex-col overflow-y-auto bg-white p-5 shadow-2xl shadow-slate-950/20 transition-transform duration-300 ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-cyan-700">NK Hijyen</p>
            <p className="mt-1 text-lg font-bold text-slate-950">Menü</p>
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
            <Link className={linkClass} href={item.href} key={item.href} onClick={closeMenu}>
              {item.label}
            </Link>
          ))}

          <div>
            <button
              aria-expanded={isProductsOpen}
              className={`${linkClass} w-full justify-between text-left`}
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
                  <Link className={linkClass} href="/urunler" onClick={closeMenu}>
                    Tüm Ürünler
                  </Link>
                  {categories.map((category) => (
                    <Link
                      className="flex min-h-[44px] items-center rounded-2xl px-4 text-sm font-semibold text-slate-600 transition hover:bg-white hover:text-cyan-800"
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
            <Link className={linkClass} href={item.href} key={item.href} onClick={closeMenu}>
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="mt-8 space-y-3 border-t border-slate-200 pt-5">
          <Link
            className="flex min-h-[46px] w-full items-center justify-center rounded-2xl bg-cyan-700 px-5 text-sm font-bold text-white shadow-lg shadow-cyan-700/20"
            href="/bize-ulasin"
            onClick={closeMenu}
          >
            Bize Ulaşın
          </Link>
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
