"use client";

import { forwardRef } from "react";

type CatalogCategoryDividerProps = {
  categoryName: string;
  productCount: number;
  pageNumber: number;
};

export const CatalogCategoryDivider = forwardRef<HTMLDivElement, CatalogCategoryDividerProps>(
  function CatalogCategoryDivider({ categoryName, productCount, pageNumber }, ref) {
    return (
      <section
        className="relative flex h-full w-full select-none overflow-hidden bg-[#fbfaf7] p-7 text-slate-950 shadow-xl shadow-slate-300 [-moz-user-select:none] [-ms-user-select:none] [-webkit-user-select:none] [user-select:none] md:p-10"
        ref={ref}
      >
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_18%,rgba(34,211,238,0.16),transparent_18rem),radial-gradient(circle_at_84%_82%,rgba(16,185,129,0.12),transparent_20rem)]" />
        <div className="absolute inset-0 opacity-[0.06] [background-image:linear-gradient(90deg,#0f172a_1px,transparent_1px),linear-gradient(#0f172a_1px,transparent_1px)] [background-size:28px_28px]" />
        <div className="relative flex h-full w-full flex-col justify-between">
          <div className="flex items-center justify-between">
            <p className="rounded-full bg-cyan-700 px-4 py-2 text-xs font-bold uppercase tracking-[0.24em] text-white shadow-lg shadow-cyan-900/10">
              Kategori bölümü
            </p>
            <p className="text-xs font-semibold text-slate-400">Sayfa {pageNumber}</p>
          </div>

          <div>
            <p className="text-sm font-bold uppercase tracking-[0.35em] text-cyan-700">NK Hijyen</p>
            <h2 className="mt-5 max-w-lg text-4xl font-black tracking-tight md:text-6xl">
              {categoryName}
            </h2>
            <p className="mt-5 max-w-md text-base leading-8 text-slate-600">
              Bu bölümde ilgili kategoriye ait ürünleri inceleyebilirsiniz.
            </p>
          </div>

          <div className="flex items-end justify-between gap-5 border-t border-slate-200 pt-5">
            <div>
              <p className="text-5xl font-black text-slate-950">{productCount}</p>
              <p className="mt-1 text-sm font-semibold text-slate-500">katalog ürünü</p>
            </div>
            <div className="rounded-3xl border border-cyan-100 bg-white/80 px-5 py-4 text-right shadow-lg shadow-slate-200/70">
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-cyan-700">Bölüm</p>
              <p className="mt-1 text-lg font-black text-slate-950">{categoryName.slice(0, 2).toLocaleUpperCase("tr-TR")}</p>
            </div>
          </div>
        </div>
      </section>
    );
  }
);
