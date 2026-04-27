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
  startProductNumber: number;
};

export const CatalogPage = forwardRef<HTMLDivElement, CatalogPageProps>(function CatalogPage(
  { categoryName, items, startProductNumber },
  ref
) {
  return (
    <article
      className="relative flex h-full w-full select-none flex-col overflow-hidden rounded-sm bg-[#fffdf8] p-2.5 shadow-xl shadow-slate-300 [-moz-user-select:none] [-ms-user-select:none] [-webkit-user-select:none] [user-select:none] md:p-4"
      ref={ref}
    >
      <div className="flex min-h-0 flex-1 flex-col">
        <div className="mb-2 flex shrink-0 items-start justify-between border-b border-cyan-100 pb-2">
          <div>
            <p className="text-[9px] font-bold uppercase tracking-[0.22em] text-cyan-700 md:text-[10px] md:tracking-[0.26em]">Ürün listesi</p>
            <h2 className="mt-0.5 line-clamp-1 text-base font-black tracking-tight text-slate-950 md:text-xl">{categoryName}</h2>
          </div>
        </div>

        <div className="grid min-h-0 flex-1 grid-cols-2 grid-rows-2 gap-2 md:gap-3">
          {items.map((item, index) => (
            <CatalogProductCard item={item} key={item.id} productNumber={startProductNumber + index} />
          ))}
        </div>
      </div>

      <div className="pointer-events-none absolute inset-y-0 left-0 w-4 bg-gradient-to-r from-slate-300/20 to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-4 bg-gradient-to-l from-slate-300/10 to-transparent" />
    </article>
  );
});
