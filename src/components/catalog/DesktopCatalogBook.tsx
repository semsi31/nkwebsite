"use client";

import { CatalogPageRenderer } from "@/components/catalog/CatalogPageRenderer";
import { useCatalogSwipe } from "@/components/catalog/useCatalogSwipe";
import type { CatalogPageData } from "@/components/catalog/buildCatalogPages";
import type { CatalogDirection } from "@/components/catalog/CatalogViewer";

type DesktopCatalogBookProps = {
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

const zoomWidths: Record<DesktopCatalogBookProps["zoom"], string> = {
  100: "max-w-[980px]",
  125: "max-w-[1120px]",
  150: "max-w-[1240px]"
};

export function DesktopCatalogBook({
  canGoNext,
  canGoPrevious,
  currentPageIndex,
  direction,
  isAnimating,
  onNext,
  onPrevious,
  pages,
  zoom
}: DesktopCatalogBookProps) {
  const leftPage = pages[currentPageIndex] ?? null;
  const rightPage = pages[currentPageIndex + 1] ?? null;
  const { bind, dragOffset, isDragging } = useCatalogSwipe({
    canGoNext,
    canGoPrevious,
    disabled: isAnimating,
    maxDragOffset: 24,
    onNext,
    onPrevious,
    thresholdPx: zoom === 100 ? 80 : 120,
    thresholdRatio: 0.12
  });
  const animationClass =
    direction === "next"
      ? "animate-[catalog-slide-next_220ms_ease-out]"
      : direction === "prev"
        ? "animate-[catalog-slide-prev_220ms_ease-out]"
        : "";

  return (
    <div className="hidden w-full overflow-x-auto px-4 lg:block">
      <div
        className={`mx-auto grid w-full select-none grid-cols-2 overflow-hidden rounded-2xl bg-white shadow-2xl shadow-slate-950/20 ${
          isDragging ? "cursor-grabbing" : "cursor-grab"
        } ${animationClass} ${zoomWidths[zoom]}`}
        key={`desktop-spread-${currentPageIndex}`}
        style={{
          transform: isDragging ? `translateX(${dragOffset}px)` : undefined,
          transition: isDragging ? "none" : undefined
        }}
        {...bind}
      >
        <div className="relative animate-[catalog-page-fade_180ms_ease-out]">
          <CatalogPageRenderer page={leftPage} variant="desktop" />
          <div className="pointer-events-none absolute inset-y-0 right-0 w-8 bg-gradient-to-l from-slate-300/35 to-transparent" />
        </div>
        <div className="relative animate-[catalog-page-fade_180ms_ease-out] border-l border-slate-200">
          <CatalogPageRenderer page={rightPage} variant="desktop" />
          <div className="pointer-events-none absolute inset-y-0 left-0 w-8 bg-gradient-to-r from-slate-300/35 to-transparent" />
        </div>
      </div>
    </div>
  );
}
