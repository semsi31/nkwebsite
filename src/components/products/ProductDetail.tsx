import Link from "next/link";
import { SafeImage } from "@/components/ui/SafeImage";
import { ProductGrid } from "@/components/products/ProductGrid";
import { whatsappUrl } from "@/lib/contact";
import type { Product } from "@/types/product";

type ProductDetailProps = {
  product: Product;
  categoryName?: string;
  categoryNames?: Record<string, string>;
  relatedProducts?: Product[];
  whatsappPhone?: string | null;
};

export function ProductDetail({
  product,
  categoryName,
  categoryNames = {},
  relatedProducts = [],
  whatsappPhone
}: ProductDetailProps) {
  const description = product.description.trim();
  const productWhatsappMessage = `Merhaba, ${product.name} ürünü hakkında bilgi almak istiyorum.`;

  return (
    <div className="space-y-8">
      <article className="grid gap-7 lg:grid-cols-[1.05fr_0.95fr] lg:items-start">
        <div className="overflow-hidden rounded-[1.75rem] border border-slate-100 bg-white p-3 shadow-xl shadow-slate-200/70">
          <div className="flex aspect-[4/3] items-center justify-center overflow-hidden rounded-[1.25rem] bg-gradient-to-br from-slate-100 via-white to-cyan-50 p-6">
            <SafeImage
              alt={product.name}
              className="h-full w-full object-contain"
              fallbackClassName="flex h-28 w-28 items-center justify-center rounded-3xl border border-cyan-100 bg-white text-xl font-black text-cyan-700 shadow-sm"
              src={product.image_url}
            />
          </div>
        </div>

        <div className="rounded-[1.75rem] border border-slate-100 bg-white p-6 shadow-xl shadow-slate-200/70 md:p-7">
          <nav className="flex flex-wrap items-center gap-2 text-sm text-slate-500" aria-label="Breadcrumb">
            <Link className="hover:text-cyan-700" href="/">
              Ana Sayfa
            </Link>
            <span>/</span>
            <Link className="hover:text-cyan-700" href="/urunler">
              Ürünlerimiz
            </Link>
            <span>/</span>
            <span className="text-slate-700">{product.name}</span>
          </nav>

          <p className="mt-8 inline-flex rounded-full bg-cyan-50 px-4 py-2 text-sm font-semibold text-cyan-800">
            {categoryName ?? "Kategori"}
          </p>
          <h1 className="mt-5 text-3xl font-bold tracking-tight text-slate-950 md:text-5xl">
            {product.name}
          </h1>
          {description ? (
            <div className="mt-6">
              <p className="whitespace-pre-line text-base leading-8 text-slate-700">{description}</p>
            </div>
          ) : null}

          <div className="mt-7 rounded-[1.5rem] border border-slate-200 bg-slate-950 p-5 text-white">
            <h2 className="text-lg font-bold">Bilgi ve teklif alın</h2>
            <p className="mt-3 text-sm leading-6 text-cyan-50/85">
              Bu ürün hakkında detaylı bilgi almak için bizimle iletişime geçebilirsiniz.
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <a
                className="rounded-full bg-emerald-500 px-5 py-2.5 text-sm font-bold text-white transition hover:bg-emerald-400"
                href={whatsappUrl(whatsappPhone, productWhatsappMessage)}
                rel="noopener noreferrer"
                target="_blank"
              >
                WhatsApp / İletişim
              </a>
              <Link
                className="rounded-full border border-white/20 bg-white/10 px-5 py-2.5 text-sm font-bold text-white transition hover:bg-white/20"
                href="/katalog"
              >
                Kataloğu İncele
              </Link>
            </div>
          </div>
        </div>
      </article>

      {relatedProducts.length > 0 ? (
        <section>
          <div className="mb-6 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-sm font-semibold uppercase tracking-wide text-cyan-700">Benzer ürünler</p>
              <h2 className="mt-2 text-2xl font-bold text-slate-950 md:text-3xl">Aynı kategorideki diğer ürünler</h2>
            </div>
            <Link
              className="inline-flex w-fit rounded-full border border-cyan-200 bg-white px-5 py-2.5 text-sm font-bold text-cyan-800 transition hover:bg-cyan-50"
              href="/urunler"
            >
              Tüm ürünleri gör
            </Link>
          </div>
          <ProductGrid categoryNames={categoryNames} products={relatedProducts} />
        </section>
      ) : null}
    </div>
  );
}
