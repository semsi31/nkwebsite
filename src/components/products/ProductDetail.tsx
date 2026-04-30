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
  const productWhatsappUrl = whatsappUrl(whatsappPhone, productWhatsappMessage);

  return (
    <div className="space-y-7 md:space-y-8">
      <article className="overflow-hidden rounded-[1.75rem] border border-slate-100 bg-white shadow-md shadow-slate-200/70 lg:grid lg:grid-cols-[1.05fr_0.95fr] lg:items-start lg:gap-7 lg:overflow-visible lg:border-0 lg:bg-transparent lg:shadow-none">
        <div className="bg-gray-50 p-3 lg:overflow-hidden lg:rounded-[1.75rem] lg:border lg:border-gray-200 lg:shadow-sm">
          <div className="flex aspect-[4/3] max-h-[420px] items-center justify-center overflow-hidden rounded-[1.25rem] bg-gradient-to-br from-gray-50 via-white to-cyan-50 p-4 sm:p-5 lg:p-6">
            <SafeImage
              alt={product.name}
              className="h-full w-full object-contain"
              fallbackClassName="flex h-28 w-28 items-center justify-center rounded-3xl border border-cyan-100 bg-white text-xl font-black text-cyan-700 shadow-sm"
              src={product.image_url}
            />
          </div>
        </div>

        <div className="p-5 md:p-7 lg:rounded-[1.75rem] lg:border lg:border-slate-100 lg:bg-white lg:shadow-xl lg:shadow-slate-200/70">
          <nav className="flex flex-wrap items-center gap-2 text-xs text-slate-500 sm:text-sm" aria-label="Breadcrumb">
            <Link className="hover:text-cyan-700" href="/">
              Ana Sayfa
            </Link>
            <span>/</span>
            <Link className="hover:text-cyan-700" href="/urunler">
              Ürünlerimiz
            </Link>
          </nav>

          <p className="mt-5 inline-flex rounded-full bg-cyan-50 px-4 py-2 text-sm font-semibold text-cyan-800 md:mt-8">
            {categoryName ?? "Kategori"}
          </p>
          <h1 className="mt-4 max-w-2xl text-2xl font-semibold leading-tight tracking-tight text-slate-950 md:mt-5 md:text-3xl">
            {product.name}
          </h1>
          {description ? (
            <div className="mt-5 md:mt-6">
              <p className="whitespace-pre-line text-sm leading-7 text-slate-700 sm:text-base sm:leading-8">{description}</p>
            </div>
          ) : null}

          <div className="mt-5 rounded-2xl border border-gray-200 bg-white p-4 shadow-sm sm:p-5 lg:p-6">
            <h2 className="text-lg font-semibold text-slate-950">Bilgi ve teklif alın</h2>
            <p className="mt-3 text-sm leading-6 text-gray-500">
              Bu ürün hakkında detaylı bilgi almak için bizimle iletişime geçebilirsiniz.
            </p>
            {productWhatsappUrl ? (
              <div className="mt-4">
                <a
                  className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-teal-600 px-5 py-3 text-sm font-medium text-white shadow-sm shadow-teal-900/10 transition hover:bg-teal-700"
                  href={productWhatsappUrl}
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  <svg
                    aria-hidden="true"
                    className="h-4 w-4"
                    fill="none"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    viewBox="0 0 24 24"
                  >
                    <path d="M21 11.5a8.4 8.4 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.4 8.4 0 0 1-3.8-.9L3 21l1.9-5.7a8.4 8.4 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.4 8.4 0 0 1 3.8-.9h.5a8.5 8.5 0 0 1 8 8v.5Z" />
                  </svg>
                  WhatsApp / İletişim
                </a>
              </div>
            ) : null}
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
              className="inline-flex min-h-[44px] w-full items-center justify-center rounded-full border border-cyan-200 bg-white px-5 py-2.5 text-sm font-bold text-cyan-800 transition hover:bg-cyan-50 sm:w-fit"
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
