type CatalogCategoryPageProps = {
  categoryName: string;
  compact?: boolean;
  description: string | null;
  productCount: number;
};

export function CatalogCategoryPage({
  categoryName,
  compact = false,
  description,
  productCount
}: CatalogCategoryPageProps) {
  return (
    <div className="relative h-full w-full overflow-hidden bg-[#fbfaf7] text-slate-950">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_18%_18%,rgba(34,211,238,0.15),transparent_18rem),radial-gradient(circle_at_84%_82%,rgba(16,185,129,0.12),transparent_20rem)]" />
      <div className="pointer-events-none absolute inset-0 opacity-[0.05] [background-image:linear-gradient(90deg,#0f172a_1px,transparent_1px),linear-gradient(#0f172a_1px,transparent_1px)] [background-size:28px_28px]" />

      <div className={`relative flex h-full flex-col justify-between ${compact ? "p-6" : "p-10"}`}>
        <div>
          <p
            className={`font-bold uppercase tracking-[0.32em] text-cyan-700 ${
              compact ? "text-[10px]" : "text-xs"
            }`}
          >
            Ürün grubu
          </p>
          <h2
            className={`mt-4 font-black tracking-tight text-slate-950 ${
              compact ? "text-3xl" : "text-5xl"
            }`}
          >
            {categoryName}
          </h2>
          <p
            className={`mt-4 max-w-md leading-7 text-slate-600 ${compact ? "text-sm" : "text-base"}`}
          >
            {description || "Kurumsal kullanım için seçilen ürünleri sonraki sayfalarda inceleyebilirsiniz."}
          </p>
        </div>

        <div className="border-t border-slate-200 pt-4">
          <p className={`font-bold uppercase tracking-[0.24em] text-slate-400 ${compact ? "text-xs" : "text-sm"}`}>
            {productCount} ürün
          </p>
        </div>
      </div>
    </div>
  );
}
