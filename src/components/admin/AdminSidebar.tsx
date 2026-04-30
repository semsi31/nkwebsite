"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import { SiteLogo } from "@/components/common/SiteLogo";
import { createClient } from "@/lib/supabase/client";

type AdminSidebarProps = {
  logoUrl?: string | null;
};

const adminNavItems = [
  { href: "/admin", label: "Dashboard" },
  { href: "/admin/hero-slides", label: "Slider" },
  { href: "/admin/categories", label: "Kategoriler" },
  { href: "/admin/products", label: "Ürünler" },
  { href: "/admin/services", label: "Hizmetler" },
  { href: "/admin/about", label: "Hakkımızda" },
  { href: "/admin/messages", label: "Mesajlar" },
  { href: "/admin/settings", label: "Ayarlar" }
];

export function AdminSidebar({ logoUrl }: AdminSidebarProps) {
  const pathname = usePathname();
  const router = useRouter();
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  async function handleLogout() {
    setIsLoggingOut(true);

    const supabase = createClient();
    await supabase.auth.signOut();

    router.replace("/admin/login");
    router.refresh();
  }

  return (
    <aside className="border-b border-slate-800 bg-slate-950 text-white lg:sticky lg:top-0 lg:flex lg:h-screen lg:flex-col lg:border-b-0 lg:border-r">
      <div className="flex items-center gap-3 px-4 py-4">
        <SiteLogo
          className="flex h-11 w-11 items-center justify-center overflow-hidden rounded-xl bg-slate-900 text-xs font-bold text-cyan-300 shadow-lg shadow-slate-950/30"
          imageClassName="w-full h-full object-cover object-center scale-[1.08]"
          logoUrl={logoUrl}
        />
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-cyan-200">Admin</p>
          <h2 className="mt-1 text-base font-bold">NK Hijyen</h2>
        </div>
      </div>

      <nav className="flex-1 overflow-x-auto px-3 pb-3 lg:overflow-visible" aria-label="Admin menü">
        <ul className="flex min-w-max gap-2 lg:min-w-0 lg:flex-col">
          {adminNavItems.map((item) => {
            const isActive = item.href === "/admin" ? pathname === item.href : pathname.startsWith(item.href);

            return (
              <li key={item.href}>
              <Link
                className={`block rounded-xl px-3 py-2 text-sm font-semibold transition ${
                  isActive
                    ? "bg-cyan-400 text-slate-950"
                    : "text-slate-300 hover:bg-white/10 hover:text-white"
                }`}
                href={item.href}
              >
                {item.label}
              </Link>
              </li>
            );
          })}
        </ul>
      </nav>
      <div className="hidden p-3 lg:block">
        <button
          className="w-full rounded-xl border border-white/15 px-3 py-2 text-sm font-semibold text-slate-100 transition hover:bg-white/10 disabled:cursor-not-allowed disabled:opacity-60"
          disabled={isLoggingOut}
          onClick={handleLogout}
          type="button"
        >
          {isLoggingOut ? "Çıkış yapılıyor..." : "Çıkış Yap"}
        </button>
      </div>
    </aside>
  );
}
