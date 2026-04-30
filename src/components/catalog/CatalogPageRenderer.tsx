import { CatalogCategoryPage } from "@/components/catalog/CatalogCategoryPage";
import { CatalogCoverPage } from "@/components/catalog/CatalogCoverPage";
import { CatalogPageFrame } from "@/components/catalog/CatalogPageFrame";
import { CatalogProductPage } from "@/components/catalog/CatalogProductPage";
import type { CatalogPageData } from "@/components/catalog/buildCatalogPages";

type CatalogPageRendererProps = {
  page: CatalogPageData | null;
  variant: "desktop" | "mobile";
};

export function CatalogPageRenderer({ page, variant }: CatalogPageRendererProps) {
  if (!page) {
    return (
      <CatalogPageFrame innerClassName="bg-gradient-to-br from-slate-50 to-white">
        <div className="h-full w-full" />
      </CatalogPageFrame>
    );
  }

  if (page.type === "cover") {
    return <CatalogCoverPage />;
  }

  if (page.type === "category") {
    return (
      <CatalogCategoryPage
        categoryName={page.categoryName}
        description={page.description}
        productCount={page.productCount}
      />
    );
  }

  return <CatalogProductPage categoryName={page.categoryName} products={page.products} variant={variant} />;
}
