import { ProductDetail } from "@/components/products/ProductDetail";
import { getActiveCategories } from "@/lib/supabase/categories";
import { getProductBySlug, getRelatedActiveProducts } from "@/lib/supabase/products";
import { getSiteSettings } from "@/lib/supabase/siteSettings";
import type { Product } from "@/types/product";
import type { SiteSettings } from "@/types/siteSettings";

type ProductDetailPageProps = {
  params: Promise<{
    productSlug: string;
  }>;
};

type ProductDetailData = {
  product: Product | null;
  categoryName?: string;
  categoryNames: Record<string, string>;
  relatedProducts: Product[];
  siteSettings: SiteSettings | null;
};

async function loadProductDetail(productSlug: string): Promise<ProductDetailData> {
  try {
    const product = await getProductBySlug(productSlug);

    if (!product) {
      return { product: null, categoryNames: {}, relatedProducts: [], siteSettings: null };
    }

    const [categoriesResult, relatedProductsResult, siteSettingsResult] = await Promise.allSettled([
      getActiveCategories(),
      getRelatedActiveProducts(product.category_id, product.id),
      getSiteSettings()
    ]);
    const categories = categoriesResult.status === "fulfilled" ? categoriesResult.value : [];
    const relatedProducts = relatedProductsResult.status === "fulfilled" ? relatedProductsResult.value : [];
    const siteSettings = siteSettingsResult.status === "fulfilled" ? siteSettingsResult.value : null;
    const category = categories.find((item) => item.id === product.category_id);
    const categoryNames = Object.fromEntries(categories.map((item) => [item.id, item.name]));

    return { product, categoryName: category?.name, categoryNames, relatedProducts, siteSettings };
  } catch {
    return { product: null, categoryNames: {}, relatedProducts: [], siteSettings: null };
  }
}

export default async function ProductDetailPage({ params }: ProductDetailPageProps) {
  const { productSlug } = await params;
  const { product, categoryName, categoryNames, relatedProducts, siteSettings } = await loadProductDetail(productSlug);

  if (!product) {
    return (
      <section className="mx-auto max-w-6xl px-6 py-12">
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-8 text-center text-slate-600">
          Ürün bulunamadı veya yayında değil.
        </div>
      </section>
    );
  }

  return (
    <section className="mx-auto max-w-7xl px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
      <ProductDetail
        categoryName={categoryName}
        categoryNames={categoryNames}
        product={product}
        relatedProducts={relatedProducts}
        whatsappPhone={siteSettings?.whatsapp_phone}
      />
    </section>
  );
}
