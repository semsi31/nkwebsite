import { SafeImage } from "@/components/ui/SafeImage";
import type { CatalogProduct } from "@/components/catalog/buildCatalogPages";

type CatalogProductPageProps = {
  categoryName: string;
  compact?: boolean;
  products: CatalogProduct[];
};

export function CatalogProductPage({ categoryName, compact = false, products }: CatalogProductPageProps) {
  return (
    <div className="flex h-full w-full flex-col overflow-hidden bg-[#fffdf8] text-slate-950">
      <header className={`shrink-0 border-b border-cyan-100 ${compact ? "mb-2 px-3 pt-3 pb-2" : "mb-3 px-5 pt-5 pb-3"}`}>
        <p className="text-[10px] font-bold uppercase tracking-[0.24em] text-cyan-700">Ürün listesi</p>
        <h2 className={`mt-1 line-clamp-1 font-black tracking-tight ${compact ? "text-base" : "text-xl"}`}>
          {categoryName}
        </h2>
      </header>

      <div className={`grid min-h-0 flex-1 grid-cols-2 grid-rows-2 ${compact ? "gap-2 px-3 pb-3" : "gap-3 px-5 pb-5"}`}>
        {products.map((product, index) => (
          <article
            className={`relative flex min-h-0 flex-col overflow-hidden rounded-xl border border-slate-100 bg-white/95 shadow-sm ${
              compact ? "p-2" : "p-3"
            }`}
            key={product.id}
          >
            <span className="absolute right-2 top-2 z-10 rounded-full bg-slate-950 px-1.5 py-0.5 text-[9px] font-black text-white">
              {index + 1}
            </span>
            <div
              className={`flex shrink-0 items-center justify-center overflow-hidden rounded-lg border border-slate-100 bg-gradient-to-br from-white via-slate-50 to-cyan-50 ${
                compact ? "h-20 p-1.5" : "h-24 p-2"
              }`}
            >
              <SafeImage
                alt={product.name}
                className="h-full w-full object-contain"
                fallbackClassName="flex h-16 w-16 items-center justify-center rounded-2xl border border-cyan-100 bg-white text-sm font-black text-cyan-700"
                src={product.imageUrl}
              />
            </div>
            <div className={`${compact ? "mt-1.5 pt-1.5" : "mt-2 pt-2"} min-h-0 flex-1 overflow-hidden border-t border-slate-100`}>
              <p className="mb-0.5 text-[9px] font-black uppercase tracking-[0.16em] text-cyan-700">Ürün</p>
              <h3
                className={`line-clamp-2 font-black leading-tight text-slate-950 ${compact ? "text-[11px]" : "text-sm"}`}
              >
                {product.name}
              </h3>
              {product.description ? (
                <p
                  className={`mt-1 line-clamp-2 text-slate-600 ${compact ? "text-[10px] leading-4" : "text-xs leading-5"}`}
                >
                  {product.description}
                </p>
              ) : null}
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
