"use client";

import { SafeImage } from "@/components/ui/SafeImage";
import type { CatalogPageItem } from "@/components/catalog/CatalogPage";

type CatalogProductCardProps = {
  item: CatalogPageItem;
};

export function CatalogProductCard({ item }: CatalogProductCardProps) {
  return (
    <article className="flex h-full min-h-0 select-none flex-col rounded-2xl border border-slate-200/80 bg-white p-3 shadow-sm shadow-slate-200/70 [-moz-user-select:none] [-ms-user-select:none] [-webkit-user-select:none] [user-select:none]">
      <div className="flex aspect-[4/3] items-center justify-center overflow-hidden rounded-xl border border-slate-100 bg-gradient-to-br from-white via-slate-50 to-cyan-50/70 p-3">
        <SafeImage
          alt={item.name}
          className="h-full w-full object-contain"
          fallbackClassName="flex h-16 w-16 items-center justify-center rounded-2xl border border-cyan-100 bg-white text-sm font-black text-cyan-700"
          src={item.imageUrl}
        />
      </div>

      <div className="mt-3 flex flex-1 flex-col">
        <span className="mb-2 w-fit rounded-full bg-cyan-50 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-cyan-800">
          {item.categoryName}
        </span>
        <h3 className="line-clamp-2 text-sm font-bold leading-snug text-slate-950 md:text-base">
          {item.name}
        </h3>
        {item.shortDescription ? (
          <p className="mt-2 line-clamp-3 text-xs leading-5 text-slate-600">
            {item.shortDescription}
          </p>
        ) : null}
      </div>
    </article>
  );
}
