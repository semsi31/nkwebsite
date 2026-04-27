"use client";

import { forwardRef } from "react";

type CatalogCategoryDividerProps = {
  categoryName: string;
  productCount: number;
};

export const CatalogCategoryDivider = forwardRef<HTMLDivElement, CatalogCategoryDividerProps>(
  function CatalogCategoryDivider({ categoryName, productCount }, ref) {
    return (
      <section
        className="relative flex h-full w-full select-none overflow-hidden bg-[#fbfaf7] p-5 text-slate-950 shadow-xl shadow-slate-300 [-moz-user-select:none] [-ms-user-select:none] [-webkit-user-select:none] [user-select:none] md:p-10"
        ref={ref}
      >
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_18%_18%,rgba(34,211,238,0.16),transparent_18rem),radial-gradient(circle_at_84%_82%,rgba(16,185,129,0.12),transparent_20rem)]" />
        <div className="pointer-events-none absolute inset-0 opacity-[0.06] [background-image:linear-gradient(90deg,#0f172a_1px,transparent_1px),linear-gradient(#0f172a_1px,transparent_1px)] [background-size:28px_28px]" />
        <div className="relative flex h-full w-full flex-col justify-between">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.35em] text-cyan-700">Ürün grubu</p>
            <h2 className="mt-5 max-w-lg text-3xl font-black tracking-tight md:text-6xl">
              {categoryName}
            </h2>
            <p className="mt-5 max-w-md text-base leading-8 text-slate-600">
              Kurumsal kullanım için seçilen ürünleri sonraki sayfalarda inceleyebilirsiniz.
            </p>
          </div>

          <div className="border-t border-slate-200 pt-5">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.24em] text-slate-400">
                {productCount} ürün
              </p>
            </div>
          </div>
        </div>
      </section>
    );
  }
);
