import { CatalogPageFrame } from "@/components/catalog/CatalogPageFrame";
import { SafeImage } from "@/components/ui/SafeImage";
import type { CatalogProduct } from "@/components/catalog/buildCatalogPages";

type CatalogProductPageProps = {
  categoryName: string;
  products: CatalogProduct[];
  variant: "desktop" | "mobile";
};

export function CatalogProductPage({ categoryName, products, variant }: CatalogProductPageProps) {
  const isMobile = variant === "mobile";

  return (
    <CatalogPageFrame innerClassName="flex flex-col bg-[#fffdf8] p-4 text-slate-950 md:p-6">
      <header className="mb-4 shrink-0 border-b border-cyan-100 pb-3">
        <p className="text-[10px] font-bold uppercase tracking-[0.24em] text-cyan-700">Ürün listesi</p>
        <h2 className="mt-1 line-clamp-1 text-xl font-black tracking-tight md:text-2xl">{categoryName}</h2>
      </header>

      <div className={`grid min-h-0 flex-1 gap-3 ${isMobile ? "grid-cols-1" : "grid-cols-1 grid-rows-2"}`}>
        {products.map((product) => (
          <article
            className="flex min-h-0 flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white p-3 shadow-sm"
            key={product.id}
          >
            <div className={`${isMobile ? "h-36" : "h-28"} flex shrink-0 items-center justify-center overflow-hidden rounded-xl border border-slate-100 bg-gradient-to-br from-white via-slate-50 to-cyan-50 p-3`}>
              <SafeImage
                alt={product.name}
                className="h-full w-full object-contain"
                fallbackClassName="flex h-16 w-16 items-center justify-center rounded-2xl border border-cyan-100 bg-white text-sm font-black text-cyan-700"
                src={product.imageUrl}
              />
            </div>
            <div className="mt-3 min-h-0 flex-1 overflow-hidden border-t border-slate-100 pt-3">
              <p className="mb-1 text-[10px] font-black uppercase tracking-[0.18em] text-cyan-700">Ürün</p>
              <h3 className={`${isMobile ? "text-lg" : "text-sm"} line-clamp-2 font-black leading-tight text-slate-950`}>
                {product.name}
              </h3>
              {product.description ? (
                <p className={`${isMobile ? "text-sm leading-6" : "text-xs leading-5"} mt-2 line-clamp-3 text-slate-600`}>
                  {product.description}
                </p>
              ) : null}
            </div>
          </article>
        ))}
      </div>
    </CatalogPageFrame>
  );
}
