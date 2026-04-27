"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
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
  const pathname = usePathname();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isProductsOpen, setIsProductsOpen] = useState(false);
  const dropdownRef = useRef<HTMLLIElement>(null);
  const isHomePage = pathname === "/";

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
    <header
      className={
        isHomePage
          ? "fixed inset-x-0 top-5 z-40 px-4 sm:px-6 lg:px-8"
          : "sticky top-0 z-40 border-b border-white/70 bg-white/90 shadow-sm shadow-slate-200/60 backdrop-blur-xl"
      }
    >
      <div
        className={`mx-auto flex items-center justify-between gap-5 ${
          isHomePage
            ? "max-w-6xl rounded-full border border-white/70 bg-white/95 px-5 py-3 shadow-2xl shadow-slate-950/15 backdrop-blur-xl sm:px-7"
            : "max-w-7xl px-4 py-2.5 sm:px-6 lg:px-8"
        }`}
      >
        <Link className="flex items-center gap-3" href="/" onClick={closeMenus}>
          <Image
            alt="NK Hijyen"
            className={`${isHomePage ? "h-11 w-11 sm:h-12 sm:w-12" : "h-12 w-12 sm:h-14 sm:w-14"} rounded-2xl object-cover shadow-lg shadow-cyan-700/20`}
            height={64}
            priority
            src="/logo.jpg"
            width={64}
          />
          <span>
            <span className={`${isHomePage ? "text-lg" : "text-xl"} block font-bold tracking-tight text-slate-950`}>
              NK Hijyen
            </span>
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
          className={`${isMenuOpen ? "block" : "hidden"} absolute left-4 right-4 ${
            isHomePage ? "top-20" : "top-20"
          } max-h-[calc(100vh-6rem)] overflow-y-auto rounded-3xl border border-slate-200 bg-white p-3 shadow-2xl shadow-slate-300 md:static md:block md:max-h-none md:overflow-visible md:border-0 md:bg-transparent md:p-0 md:shadow-none`}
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
    </header>
  );
}
