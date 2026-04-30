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
      <header className={`mb-4 shrink-0 border-b border-cyan-100 pb-3 ${compact ? "px-4 pt-4" : "px-6 pt-6"}`}>
        <p className="text-[10px] font-bold uppercase tracking-[0.24em] text-cyan-700">Ürün listesi</p>
        <h2 className={`mt-1 line-clamp-1 font-black tracking-tight ${compact ? "text-xl" : "text-2xl"}`}>
          {categoryName}
        </h2>
      </header>

      <div className={`grid min-h-0 flex-1 gap-3 px-4 pb-4 ${compact ? "grid-cols-1" : "grid-cols-2"}`}>
        {products.map((product) => (
          <article
            className="flex min-h-0 flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white p-3 shadow-sm"
            key={product.id}
          >
            <div
              className={`flex shrink-0 items-center justify-center overflow-hidden rounded-xl border border-slate-100 bg-gradient-to-br from-white via-slate-50 to-cyan-50 p-3 ${
                compact ? "h-32" : "h-28"
              }`}
            >
              <SafeImage
                alt={product.name}
                className="h-full w-full object-contain"
                fallbackClassName="flex h-16 w-16 items-center justify-center rounded-2xl border border-cyan-100 bg-white text-sm font-black text-cyan-700"
                src={product.imageUrl}
              />
            </div>
            <div className="mt-3 min-h-0 flex-1 overflow-hidden border-t border-slate-100 pt-3">
              <p className="mb-1 text-[10px] font-black uppercase tracking-[0.18em] text-cyan-700">Ürün</p>
              <h3
                className={`line-clamp-2 font-black leading-tight text-slate-950 ${compact ? "text-base" : "text-sm"}`}
              >
                {product.name}
              </h3>
              {product.description ? (
                <p
                  className={`mt-2 line-clamp-3 text-slate-600 ${compact ? "text-sm leading-6" : "text-xs leading-5"}`}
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
