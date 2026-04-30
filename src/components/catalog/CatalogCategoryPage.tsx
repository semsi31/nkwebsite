import { CatalogPageFrame } from "@/components/catalog/CatalogPageFrame";

type CatalogCategoryPageProps = {
  categoryName: string;
  description: string | null;
  productCount: number;
};

export function CatalogCategoryPage({ categoryName, description, productCount }: CatalogCategoryPageProps) {
  return (
    <CatalogPageFrame innerClassName="relative bg-[#fbfaf7] p-7 text-slate-950 md:p-10">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_18%_18%,rgba(34,211,238,0.15),transparent_18rem),radial-gradient(circle_at_84%_82%,rgba(16,185,129,0.12),transparent_20rem)]" />
      <div className="pointer-events-none absolute inset-0 opacity-[0.05] [background-image:linear-gradient(90deg,#0f172a_1px,transparent_1px),linear-gradient(#0f172a_1px,transparent_1px)] [background-size:28px_28px]" />

      <div className="relative flex h-full flex-col justify-between">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.32em] text-cyan-700 md:text-sm">
            Ürün grubu
          </p>
          <h2 className="mt-5 text-3xl font-black tracking-tight text-slate-950 md:text-5xl">
            {categoryName}
          </h2>
          <p className="mt-5 max-w-md text-sm leading-7 text-slate-600 md:text-base">
            {description || "Kurumsal kullanım için seçilen ürünleri sonraki sayfalarda inceleyebilirsiniz."}
          </p>
        </div>

        <div className="border-t border-slate-200 pt-5">
          <p className="text-sm font-bold uppercase tracking-[0.24em] text-slate-400">{productCount} ürün</p>
        </div>
      </div>
    </CatalogPageFrame>
  );
}
