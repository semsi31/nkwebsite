"use client";

import { forwardRef } from "react";
import { useState } from "react";

export const CatalogCover = forwardRef<HTMLDivElement>(function CatalogCover(_, ref) {
  const [hasImageError, setHasImageError] = useState(false);

  return (
    <div
      className="flex h-full w-full select-none overflow-hidden bg-slate-950 [-moz-user-select:none] [-ms-user-select:none] [-webkit-user-select:none] [user-select:none]"
      ref={ref}
    >
      <div className="relative flex h-full w-full overflow-hidden bg-[radial-gradient(circle_at_18%_16%,rgba(34,211,238,0.36),transparent_18rem),radial-gradient(circle_at_82%_78%,rgba(16,185,129,0.24),transparent_22rem),linear-gradient(135deg,#020617,#0f172a_48%,#0f766e)] text-white">
        {!hasImageError ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            alt=""
            className="absolute inset-0 h-full w-full object-cover"
            onError={() => setHasImageError(true)}
            src="/catalog/catalog-cover.jpg"
          />
        ) : null}
        <div className="absolute inset-0 bg-[linear-gradient(to_top,rgba(2,6,23,0.92),rgba(15,23,42,0.58),rgba(15,118,110,0.18))]" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(2,6,23,0.74),rgba(2,6,23,0.22),rgba(2,6,23,0.08))]" />

        <div className="relative mt-auto max-w-xl p-8 md:p-10">
          <p className="text-xs font-bold uppercase tracking-[0.32em] text-cyan-100">Ürün Kataloğu</p>
          <p className="mt-5 text-2xl font-black tracking-tight text-white">NK Hijyen</p>
          <h2 className="mt-3 text-4xl font-black leading-tight tracking-tight md:text-6xl">
            Endüstriyel Temizlik Ürünleri
          </h2>
          <p className="mt-5 max-w-lg text-base font-medium leading-8 text-cyan-50/90 md:text-lg">
            Gaziantep ve çevresi için kurumsal hijyen ve temizlik ürünleri
          </p>
        </div>
      </div>
    </div>
  );
});
