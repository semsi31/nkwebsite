"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import type { Category } from "@/types/category";

type HeaderClientProps = {
  categories: Category[];
};

const navItems = [
  { href: "/katalog", label: "Katalog" },
  { href: "/hizmetlerimiz", label: "Hizmetlerimiz" },
  { href: "/hakkimizda", label: "Hakkımızda" },
  { href: "/iletisim", label: "İletişim" }
];

export function HeaderClient({ categories }: HeaderClientProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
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

  function closeMenus() {
    setIsMenuOpen(false);
    setIsProductsOpen(false);
  }

  return (
    <header className="sticky top-0 z-40 border-b border-white/70 bg-white/90 shadow-sm shadow-slate-200/60 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-5 px-4 py-2.5 sm:px-6 lg:px-8">
        <Link className="flex items-center gap-3" href="/" onClick={closeMenus}>
          <Image
            alt="NK Hijyen"
            className="h-12 w-12 rounded-2xl object-cover shadow-lg shadow-cyan-700/20 sm:h-14 sm:w-14"
            height={64}
            priority
            src="/logo.jpg"
            width={64}
          />
          <span>
            <span className="block text-xl font-bold tracking-tight text-slate-950">NK Hijyen</span>
            <span className="block text-xs font-medium text-slate-500">
              Endüstriyel temizlik ürünleri
            </span>
          </span>
        </Link>

        <button
          aria-expanded={isMenuOpen}
          aria-label="Menüyü aç"
          className="rounded-2xl border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 shadow-sm md:hidden"
          onClick={() => setIsMenuOpen((value) => !value)}
          type="button"
        >
          Menü
        </button>

        <nav
          aria-label="Ana menü"
          className={`${isMenuOpen ? "block" : "hidden"} absolute left-4 right-4 top-20 max-h-[calc(100vh-6rem)] overflow-y-auto rounded-3xl border border-slate-200 bg-white p-3 shadow-2xl shadow-slate-300 md:static md:block md:max-h-none md:overflow-visible md:border-0 md:bg-transparent md:p-0 md:shadow-none`}
        >
          <ul className="flex flex-col gap-2 text-sm font-semibold text-slate-700 md:flex-row md:items-center md:justify-end">
            <li>
              <Link
                className="block rounded-full px-4 py-3 transition hover:bg-cyan-50 hover:text-cyan-800"
                href="/"
                onClick={closeMenus}
              >
                Ana Sayfa
              </Link>
            </li>
            <li className="relative" ref={dropdownRef}>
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
                className={`grid transition-all duration-200 ease-out md:absolute md:left-0 md:z-10 md:mt-3 md:min-w-72 ${
                  isProductsOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                }`}
              >
                <div className="overflow-hidden">
                  <div className="rounded-3xl border border-slate-200 bg-white p-2 shadow-xl shadow-slate-200">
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
    </header>
  );
}
