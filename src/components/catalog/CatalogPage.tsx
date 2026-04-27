import { forwardRef } from "react";
import { CatalogProductCard } from "@/components/catalog/CatalogProductCard";

export type CatalogPageItem = {
  id: string;
  name: string;
  shortDescription: string | null;
  imageUrl: string | null;
  categoryName: string;
};

type CatalogPageProps = {
  categoryName: string;
  items: CatalogPageItem[];
  pageNumber: number;
};

export const CatalogPage = forwardRef<HTMLDivElement, CatalogPageProps>(function CatalogPage(
  { categoryName, items, pageNumber },
  ref
) {
  return (
    <article
      className="relative flex h-full w-full select-none flex-col overflow-hidden rounded-sm bg-[#fffdf8] p-5 shadow-xl shadow-slate-300 [-moz-user-select:none] [-ms-user-select:none] [-webkit-user-select:none] [user-select:none] md:p-7"
      ref={ref}
    >
      <div className="mb-5 flex items-start justify-between border-b border-cyan-100 pb-4">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-[0.28em] text-cyan-700">NK Hijyen</p>
          <h2 className="mt-1 text-2xl font-black tracking-tight text-slate-950">{categoryName}</h2>
          <p className="mt-1 text-xs font-medium text-slate-500">Kategoriye ait ürünleri inceleyin.</p>
        </div>
        <p className="text-xs font-semibold text-slate-400">Sayfa {pageNumber}</p>
      </div>

      <div className="grid flex-1 grid-cols-2 gap-3 md:gap-4">
        {items.map((item) => (
          <CatalogProductCard item={item} key={item.id} />
        ))}
      </div>

      <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-400">
        <span>nk hijyen ürün kataloğu</span>
        <span>{categoryName}</span>
      </div>

      <div className="pointer-events-none absolute inset-y-0 left-0 w-4 bg-gradient-to-r from-slate-300/20 to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-4 bg-gradient-to-l from-slate-300/10 to-transparent" />
    </article>
  );
});
