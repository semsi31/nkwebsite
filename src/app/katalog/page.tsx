import { buildCatalogPages } from "@/components/catalog/buildCatalogPages";
import { CatalogViewer } from "@/components/catalog/CatalogViewer";
import { getActiveCategories } from "@/lib/supabase/categories";
import { getCatalogProducts } from "@/lib/supabase/products";
import type { Category } from "@/types/category";
import type { Product } from "@/types/product";

type CatalogData = {
  products: Product[];
  categories: Category[];
};

async function loadCatalogData(): Promise<CatalogData> {
  try {
    const [products, categories] = await Promise.all([
      getCatalogProducts(),
      getActiveCategories()
    ]);

    return { products, categories };
  } catch {
    return { products: [], categories: [] };
  }
}

export default async function CatalogPageRoute() {
  const { products, categories } = await loadCatalogData();
  const catalogPages = buildCatalogPages(products, categories);

  return (
    <section className="w-full max-w-full overflow-hidden">
      <CatalogViewer pages={catalogPages} />
    </section>
  );
}
