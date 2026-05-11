"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { MobileMenu } from "@/components/layout/MobileMenu";
import { SiteLogo } from "@/components/common/SiteLogo";
import type { Category } from "@/types/category";

type HeaderClientProps = {
  categories: Category[];
  logoUrl?: string | null;
  phone?: string | null;
  whatsappPhone?: string | null;
};

const navItems = [
  { href: "/katalog", label: "Katalog" },
  { href: "/hizmetlerimiz", label: "Hizmetlerimiz" },
  { href: "/hakkimizda", label: "Hakkımızda" },
  { href: "/iletisim", label: "İletişim" }
];

const headerShellClass =
  "fixed inset-x-0 top-[calc(env(safe-area-inset-top)+0.75rem)] z-40 px-3 sm:top-[calc(env(safe-area-inset-top)+1rem)] sm:px-6 lg:px-8";
const headerCardClass =
  "mx-auto flex max-w-6xl items-center justify-between gap-3 rounded-[1.75rem] border border-white/70 bg-white/95 px-4 py-3 shadow-2xl shadow-slate-950/15 backdrop-blur-xl sm:gap-5 sm:rounded-full sm:px-6 lg:px-7";
const logoClass =
  "flex h-11 w-11 items-center justify-center overflow-hidden rounded-2xl bg-white text-xs font-bold text-cyan-700 shadow-lg shadow-cyan-700/20 sm:h-14 sm:w-14";

export function HeaderClient({ categories, logoUrl, phone, whatsappPhone }: HeaderClientProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isProductsOpen, setIsProductsOpen] = useState(false);
  const dropdownRef = useRef<HTMLLIElement>(null);

  useEffect(() => {
    function closeOnOutsideClick(event: MouseEvent) {
      if (!dropdownRef.current?.contains(event.target as Node)) {
        setIsProductsOpen(false);
      }
    }

    document.addEventListener("mousedown", closeOnOutsideClick);

    return () => document.removeEventListener("mousedown", closeOnOutsideClick);
  }, []);

  const closeMobileMenu = useCallback(() => {
    setIsMobileMenuOpen(false);
  }, []);

  function closeMenus() {
    setIsMobileMenuOpen(false);
    setIsProductsOpen(false);
  }

  return (
    <header className={headerShellClass}>
      <div className={headerCardClass}>
        <Link className="flex min-w-0 items-center gap-3" href="/" onClick={closeMenus}>
          <SiteLogo
            className={logoClass}
            imageClassName="w-full h-full object-cover object-center scale-[1.08]"
            logoUrl={logoUrl}
          />
          <span className="min-w-0">
            <span className="block truncate text-base font-bold tracking-tight text-slate-950 sm:text-lg">
              NK Hijyen
            </span>
            <span className="block truncate text-[11px] font-medium text-slate-500 sm:text-xs">
              Endüstriyel temizlik ürünleri
            </span>
          </span>
        </Link>

        <button
          aria-expanded={isMobileMenuOpen}
          aria-label={isMobileMenuOpen ? "Menüyü kapat" : "Menüyü aç"}
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-slate-200 bg-white text-xl font-semibold text-slate-700 shadow-sm lg:hidden"
          onClick={() => setIsMobileMenuOpen((value) => !value)}
          type="button"
        >
          {isMobileMenuOpen ? "×" : "☰"}
        </button>

        <nav
          aria-label="Ana menü"
          className="hidden lg:block"
        >
          <ul className="flex items-center justify-end gap-2 text-sm font-semibold text-slate-700">
            <li>
              <Link
                className="block rounded-full px-4 py-3 transition hover:bg-cyan-50 hover:text-cyan-800"
                href="/"
                onClick={closeMenus}
              >
                Ana Sayfa
              </Link>
            </li>
            <li
              className="relative"
              onMouseEnter={() => setIsProductsOpen(true)}
              ref={dropdownRef}
            >
              <button
                aria-expanded={isProductsOpen}
                className="flex w-full items-center justify-between rounded-full px-4 py-3 text-left transition hover:bg-cyan-50 hover:text-cyan-800 md:w-auto"
                onClick={() => setIsProductsOpen((value) => !value)}
                type="button"
              >
                Ürünlerimiz
                <span className={`ml-2 transition-transform ${isProductsOpen ? "rotate-180" : ""}`}>
                  ˅
                </span>
              </button>
              <div
                className={`grid transition-all duration-200 ease-out md:absolute md:left-1/2 md:z-10 md:mt-4 md:min-w-72 md:-translate-x-1/2 ${
                  isProductsOpen
                    ? "pointer-events-auto grid-rows-[1fr] opacity-100"
                    : "pointer-events-none grid-rows-[0fr] opacity-0"
                }`}
              >
                <div className="overflow-hidden rounded-[1.75rem]">
                  <div className="rounded-[1.75rem] border border-white/80 bg-white/95 p-2 shadow-2xl shadow-slate-950/20 ring-1 ring-slate-900/5 backdrop-blur-xl">
                    <Link
                      className="block rounded-2xl px-4 py-3 text-sm text-slate-700 transition hover:bg-cyan-50 hover:text-cyan-800"
                      href="/urunler"
                      onClick={closeMenus}
                    >
                      Tüm Ürünler
                    </Link>
                    {categories.length > 0 ? (
                      <ul>
                        {categories.map((category) => (
                          <li key={category.id}>
                            <Link
                              className="block rounded-2xl px-4 py-3 text-sm text-slate-700 transition hover:bg-cyan-50 hover:text-cyan-800"
                              href={`/urunler/${category.slug}`}
                              onClick={closeMenus}
                            >
                              {category.name}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    ) : null}
                  </div>
                </div>
              </div>
            </li>
            {navItems.map((item) => (
              <li key={item.href}>
                <Link
                  className="block rounded-full px-4 py-3 transition hover:bg-cyan-50 hover:text-cyan-800"
                  href={item.href}
                  onClick={closeMenus}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <MobileMenu
        categories={categories}
        isOpen={isMobileMenuOpen}
        logoUrl={logoUrl}
        onClose={closeMobileMenu}
        phone={phone}
        whatsappPhone={whatsappPhone}
      />
    </header>
  );
}
