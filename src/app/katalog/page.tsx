import { CatalogBook } from "@/components/catalog/CatalogBook";
import type { CatalogPageItem } from "@/components/catalog/CatalogPage";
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

function toCatalogItems(products: Product[], categories: Category[]): CatalogPageItem[] {
  const categoryNames = new Map(categories.map((category) => [category.id, category.name]));

  return products
    .filter((product) => categoryNames.has(product.category_id))
    .map((product) => ({
      id: product.id,
      name: product.name,
      shortDescription: product.short_description,
      imageUrl: product.image_url,
      categoryName: categoryNames.get(product.category_id) ?? "Kategori"
    }));
}

export default async function CatalogPageRoute() {
  const { products, categories } = await loadCatalogData();
  const catalogItems = toCatalogItems(products, categories);

  return (
    <section className="h-dvh w-full max-w-full overflow-hidden overflow-x-hidden">
      <CatalogBook items={catalogItems} />
    </section>
  );
}
