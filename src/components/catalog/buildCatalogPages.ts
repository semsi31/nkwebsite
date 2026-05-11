import type { Category } from "@/types/category";
import type { Product } from "@/types/product";

export type CatalogProduct = {
  displayIndex: number;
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

const PRODUCTS_PER_PAGE = 4;

function chunkProducts(products: CatalogProduct[], size: number): CatalogProduct[][] {
  const chunks: CatalogProduct[][] = [];

  for (let index = 0; index < products.length; index += size) {
    chunks.push(products.slice(index, index + size));
  }

  return chunks;
}

function sortCatalogProducts(products: Product[]) {
  return [...products].sort((firstProduct, secondProduct) => {
    const sortOrderDifference = firstProduct.sort_order - secondProduct.sort_order;

    if (sortOrderDifference !== 0) {
      return sortOrderDifference;
    }

    const createdAtDifference =
      new Date(firstProduct.created_at).getTime() - new Date(secondProduct.created_at).getTime();

    if (createdAtDifference !== 0) {
      return createdAtDifference;
    }

    return firstProduct.name.localeCompare(secondProduct.name, "tr");
  });
}

export function buildCatalogPages(products: Product[], categories: Category[]): CatalogPageData[] {
  const productsByCategory = products.reduce<Record<string, Product[]>>((groups, product) => {
    const categoryProducts = groups[product.category_id] ?? [];

    groups[product.category_id] = [...categoryProducts, product];

    return groups;
  }, {});

  const pages: CatalogPageData[] = [{ type: "cover", id: "cover" }];

  categories.forEach((category) => {
    const categoryProducts = sortCatalogProducts(productsByCategory[category.id] ?? []);

    if (categoryProducts.length === 0) {
      return;
    }

    const productsWithCategoryName = categoryProducts.map((product, categoryIndex) => {
      const productDescription = product.short_description?.trim() || product.description?.trim() || null;

      return {
        categoryName: category.name,
        description: productDescription,
        displayIndex: categoryIndex + 1,
        id: product.id,
        imageUrl: product.image_url,
        name: product.name
      };
    });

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
