"use client";

import { CatalogPageRenderer } from "@/components/catalog/CatalogPageRenderer";
import { useCatalogSwipe } from "@/components/catalog/useCatalogSwipe";
import type { CatalogPageData } from "@/components/catalog/buildCatalogPages";
import type { CatalogDirection } from "@/components/catalog/CatalogViewer";

type MobileCatalogViewerProps = {
  canGoNext: boolean;
  canGoPrevious: boolean;
  currentPageIndex: number;
  direction: CatalogDirection | null;
  isAnimating: boolean;
  onNext: () => void;
  onPrevious: () => void;
  pages: CatalogPageData[];
  zoom: 100 | 125 | 150;
};

const zoomWidths: Record<MobileCatalogViewerProps["zoom"], string> = {
  100: "w-full",
  125: "w-[112%]",
  150: "w-[124%]"
};

export function MobileCatalogViewer({
  canGoNext,
  canGoPrevious,
  currentPageIndex,
  direction,
  isAnimating,
  onNext,
  onPrevious,
  pages,
  zoom
}: MobileCatalogViewerProps) {
  const { bind, dragOffset, isDragging } = useCatalogSwipe({
    canGoNext,
    canGoPrevious,
    disabled: isAnimating,
    maxDragOffset: 20,
    onNext,
    onPrevious,
    thresholdPx: zoom === 100 ? 50 : 75,
    thresholdRatio: 0.15
  });
  const animationClass =
    direction === "next"
      ? "animate-[catalog-slide-next_220ms_ease-out]"
      : direction === "prev"
        ? "animate-[catalog-slide-prev_220ms_ease-out]"
        : "";

  return (
    <div className="w-full overflow-x-auto px-4 lg:hidden">
      <div
        className={`mx-auto max-w-[430px] select-none touch-pan-y ${animationClass} ${zoomWidths[zoom]}`}
        key={`mobile-page-${currentPageIndex}`}
        style={{
          transform: isDragging ? `translateX(${dragOffset}px)` : undefined,
          transition: isDragging ? "none" : undefined
        }}
        {...bind}
      >
        <div className="animate-[catalog-page-fade_160ms_ease-out] overflow-hidden rounded-2xl bg-white shadow-xl shadow-slate-950/15">
          <CatalogPageRenderer page={pages[currentPageIndex] ?? null} variant="mobile" />
        </div>
      </div>
    </div>
  );
}
