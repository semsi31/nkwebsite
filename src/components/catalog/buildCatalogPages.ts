import type { Category } from "@/types/category";
import type { Product } from "@/types/product";

export type CatalogProduct = {
  id: string;
  name: string;
  description: string | null;
  imageUrl: string | null;
  categoryName: string;
};

export type CatalogPageData =
  | {
      type: "cover";
      id: "cover";
    }
  | {
      type: "category";
      id: string;
      categoryName: string;
      description: string | null;
      productCount: number;
    }
  | {
      type: "products";
      id: string;
      categoryName: string;
      products: CatalogProduct[];
    };

const PRODUCTS_PER_PAGE = 2;

function chunkProducts(products: CatalogProduct[], size: number): CatalogProduct[][] {
  const chunks: CatalogProduct[][] = [];

  for (let index = 0; index < products.length; index += size) {
    chunks.push(products.slice(index, index + size));
  }

  return chunks;
}

export function buildCatalogPages(products: Product[], categories: Category[]): CatalogPageData[] {
  const productsByCategory = products.reduce<Record<string, CatalogProduct[]>>((groups, product) => {
    const productDescription = product.short_description?.trim() || product.description?.trim() || null;
    const categoryProducts = groups[product.category_id] ?? [];

    groups[product.category_id] = [
      ...categoryProducts,
      {
        id: product.id,
        name: product.name,
        description: productDescription,
        imageUrl: product.image_url,
        categoryName: ""
      }
    ];

    return groups;
  }, {});

  const pages: CatalogPageData[] = [{ type: "cover", id: "cover" }];

  categories.forEach((category) => {
    const categoryProducts = productsByCategory[category.id] ?? [];

    if (categoryProducts.length === 0) {
      return;
    }

    const productsWithCategoryName = categoryProducts.map((product) => ({
      ...product,
      categoryName: category.name
    }));

    pages.push({
      type: "category",
      id: `category-${category.id}`,
      categoryName: category.name,
      description: category.description,
      productCount: productsWithCategoryName.length
    });

    chunkProducts(productsWithCategoryName, PRODUCTS_PER_PAGE).forEach((pageProducts, pageIndex) => {
      pages.push({
        type: "products",
        id: `products-${category.id}-${pageIndex}`,
        categoryName: category.name,
        products: pageProducts
      });
    });
  });

  return pages;
}
