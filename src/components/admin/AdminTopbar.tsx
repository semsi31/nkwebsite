"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import { createClient } from "@/lib/supabase/client";

const pageTitles: Record<string, string> = {
  "/admin": "Dashboard",
  "/admin/hero-slides": "Slider",
  "/admin/categories": "Kategoriler",
  "/admin/products": "Ürünler",
  "/admin/services": "Hizmetler",
  "/admin/messages": "Mesajlar",
  "/admin/settings": "Ayarlar"
};

export function AdminTopbar() {
  const pathname = usePathname();
  const router = useRouter();
  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const title = pageTitles[pathname] ?? "Yönetim Paneli";

  async function handleLogout() {
    setIsLoggingOut(true);

    const supabase = createClient();
    await supabase.auth.signOut();

    router.replace("/admin/login");
    router.refresh();
  }

  return (
    <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/90 backdrop-blur">
      <div className="flex flex-col gap-3 px-4 py-3 sm:flex-row sm:items-center sm:justify-between lg:px-6">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-cyan-700">NK Hijyen Admin</p>
          <h1 className="text-xl font-bold text-slate-950">{title}</h1>
        </div>
        <div className="flex flex-wrap gap-2">
          <Link
            className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
            href="/"
          >
            Siteye Git
          </Link>
          <button
            className="rounded-xl bg-slate-950 px-3 py-2 text-sm font-semibold text-white transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-60"
            disabled={isLoggingOut}
            onClick={handleLogout}
            type="button"
          >
            {isLoggingOut ? "Çıkış yapılıyor..." : "Çıkış Yap"}
          </button>
        </div>
      </div>
    </header>
  );
}
