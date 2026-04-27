"use client";

import { SafeImage } from "@/components/ui/SafeImage";
import type { CatalogPageItem } from "@/components/catalog/CatalogPage";

type CatalogProductCardProps = {
  item: CatalogPageItem;
  productNumber: number;
};

export function CatalogProductCard({ item, productNumber }: CatalogProductCardProps) {
  return (
    <article className="relative flex h-full min-h-0 select-none flex-col overflow-hidden rounded-xl border border-slate-200/80 bg-white p-1.5 shadow-sm shadow-slate-200/70 [-moz-user-select:none] [-ms-user-select:none] [-webkit-user-select:none] [user-select:none] md:rounded-2xl md:p-2.5">
      <div className="absolute right-2 top-2 z-10 rounded-full bg-slate-950 px-2 py-0.5 text-[9px] font-black text-white shadow-lg shadow-slate-200 md:right-2.5 md:top-2.5 md:text-[10px]">
        {String(productNumber).padStart(2, "0")}
      </div>

      <div className="flex h-16 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-slate-100 bg-gradient-to-br from-white via-slate-50 to-cyan-50/70 p-1.5 md:h-20 md:rounded-xl md:p-2">
        <SafeImage
          alt={item.name}
          className="h-full w-full object-contain"
          fallbackClassName="flex h-16 w-16 items-center justify-center rounded-2xl border border-cyan-100 bg-white text-sm font-black text-cyan-700"
          src={item.imageUrl}
        />
      </div>

      <div className="mt-1.5 flex min-h-0 flex-1 flex-col overflow-hidden border-t border-slate-100 pt-1.5 md:mt-2 md:pt-2">
        <p className="mb-0.5 text-[8px] font-black uppercase tracking-[0.16em] text-cyan-700 md:text-[9px] md:tracking-[0.18em]">
          Ürün
        </p>
        <h3 className="line-clamp-2 text-[11px] font-black leading-tight text-slate-950 md:text-[13px]">
          {item.name}
        </h3>
        {item.shortDescription ? (
          <p className="mt-1 line-clamp-2 text-[10px] leading-3.5 text-slate-600 md:text-[11px] md:leading-4">
            {item.shortDescription}
          </p>
        ) : null}
      </div>
    </article>
  );
}
