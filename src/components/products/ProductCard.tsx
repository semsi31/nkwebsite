import Link from "next/link";
import { SafeImage } from "@/components/ui/SafeImage";
import type { Product } from "@/types/product";

type ProductCardProps = {
  product: Product;
  categoryName?: string;
};

export function ProductCard({ product, categoryName = "Ürün" }: ProductCardProps) {
  const description = (product.short_description || product.description).trim();

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-[28px] border border-slate-100 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:border-cyan-100 hover:shadow-lg">
      <div className="relative flex aspect-[4/3] items-center justify-center overflow-hidden bg-gradient-to-br from-slate-100 via-white to-cyan-50 p-4 sm:p-5">
        <SafeImage
          alt={product.name}
          className="h-full w-full object-contain transition duration-500 group-hover:scale-105"
          fallbackClassName="flex h-24 w-24 items-center justify-center rounded-3xl border border-cyan-100 bg-white text-lg font-black text-cyan-700 shadow-sm"
          src={product.image_url}
        />
        <div className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-cyan-800 shadow-sm">
          {categoryName}
        </div>
      </div>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <div>
          <h2 className="text-lg font-bold leading-snug tracking-tight text-slate-950 sm:text-xl">{product.name}</h2>
          {description ? (
            <p className="mt-3 line-clamp-3 text-sm leading-6 text-slate-600">
              {description}
            </p>
          ) : null}
        </div>

        <div className="mt-auto pt-6">
          <Link
            className="inline-flex min-h-[44px] w-full items-center justify-center rounded-full bg-cyan-700 px-6 py-2.5 text-sm font-semibold text-white shadow-lg shadow-cyan-700/20 transition hover:bg-cyan-800 sm:w-fit"
            href={`/urunler/detay/${product.slug}`}
          >
            Detay İncele
          </Link>
        </div>
      </div>
    </article>
  );
}
