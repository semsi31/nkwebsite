"use client";

import { useEffect, useRef, useState } from "react";
import { CatalogControls } from "@/components/catalog/CatalogControls";
import { DesktopCatalogBook } from "@/components/catalog/DesktopCatalogBook";
import { MobileCatalogViewer } from "@/components/catalog/MobileCatalogViewer";
import type { CatalogPageData } from "@/components/catalog/buildCatalogPages";

type CatalogViewerProps = {
  pages: CatalogPageData[];
};

export type CatalogDirection = "next" | "prev";
type ZoomLevel = 100 | 125 | 150;
const PAGE_ANIMATION_MS = 220;

export function CatalogViewer({ pages }: CatalogViewerProps) {
  const [currentPageIndex, setCurrentPageIndex] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [isAnimating, setIsAnimating] = useState(false);
  const [direction, setDirection] = useState<CatalogDirection | null>(null);
  const [zoom, setZoom] = useState<ZoomLevel>(100);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const animationTimeoutRef = useRef<number | null>(null);
  const totalPages = pages.length;
  const safeCurrentPageIndex = Math.min(currentPageIndex, Math.max(totalPages - 1, 0));
  const desktopLastPageIndex = totalPages % 2 === 0 ? Math.max(totalPages - 2, 0) : Math.max(totalPages - 1, 0);
  const isPreviousDisabled = safeCurrentPageIndex === 0;
  const isNextDisabled = safeCurrentPageIndex >= desktopLastPageIndex;

  useEffect(() => {
    function handleFullscreenChange() {
      setIsFullscreen(document.fullscreenElement === wrapperRef.current);
    }

    document.addEventListener("fullscreenchange", handleFullscreenChange);

    return () => document.removeEventListener("fullscreenchange", handleFullscreenChange);
  }, []);

  useEffect(() => {
    return () => {
      if (animationTimeoutRef.current !== null) {
        window.clearTimeout(animationTimeoutRef.current);
      }
    };
  }, []);

  function goToPage(pageDirection: CatalogDirection, pageStep: number, lastPageIndex: number) {
    if (isAnimating) {
      return;
    }

    const targetPageIndex =
      pageDirection === "next"
        ? Math.min(safeCurrentPageIndex + pageStep, lastPageIndex)
        : Math.max(safeCurrentPageIndex - pageStep, 0);

    if (targetPageIndex === safeCurrentPageIndex) {
      return;
    }

    if (animationTimeoutRef.current !== null) {
      window.clearTimeout(animationTimeoutRef.current);
    }

    setDirection(pageDirection);
    setIsAnimating(true);
    setCurrentPageIndex(targetPageIndex);

    animationTimeoutRef.current = window.setTimeout(() => {
      setIsAnimating(false);
      setDirection(null);
      animationTimeoutRef.current = null;
    }, PAGE_ANIMATION_MS);
  }

  function goToPreviousPage() {
    goToPage("prev", 1, totalPages - 1);
  }

  function goToNextPage() {
    goToPage("next", 1, totalPages - 1);
  }

  function goToPreviousSpread() {
    goToPage("prev", 2, desktopLastPageIndex);
  }

  function goToNextSpread() {
    goToPage("next", 2, desktopLastPageIndex);
  }

  async function toggleFullscreen() {
    if (!wrapperRef.current) {
      return;
    }

    if (document.fullscreenElement) {
      await document.exitFullscreen();
      return;
    }

    await wrapperRef.current.requestFullscreen();
  }

  if (totalPages <= 1) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-16">
        <div className="rounded-3xl border border-dashed border-cyan-200 bg-white/90 p-10 text-center shadow-sm">
          <p className="font-medium text-slate-700">Katalogda gösterilecek ürün bulunamadı.</p>
        </div>
      </div>
    );
  }

  return (
    <section
      className={`min-h-[calc(100vh-5rem)] overflow-hidden bg-gradient-to-br from-slate-100 via-white to-cyan-50 py-6 ${
        isFullscreen ? "flex flex-col justify-center bg-slate-100" : ""
      }`}
      ref={wrapperRef}
    >
      <div className="mx-auto flex w-full max-w-[1320px] flex-1 flex-col justify-center gap-5">
        <DesktopCatalogBook
          canGoNext={!isNextDisabled}
          canGoPrevious={!isPreviousDisabled}
          currentPageIndex={safeCurrentPageIndex}
          direction={direction}
          isAnimating={isAnimating}
          onNext={goToNextSpread}
          onPrevious={goToPreviousSpread}
          pages={pages}
          zoom={zoom}
        />
        <MobileCatalogViewer
          canGoNext={safeCurrentPageIndex < totalPages - 1}
          canGoPrevious={!isPreviousDisabled}
          currentPageIndex={safeCurrentPageIndex}
          direction={direction}
          isAnimating={isAnimating}
          onNext={goToNextPage}
          onPrevious={goToPreviousPage}
          pages={pages}
          zoom={zoom}
        />
        <div className="hidden lg:block">
          <CatalogControls
            currentPage={safeCurrentPageIndex + 1}
            isFullscreen={isFullscreen}
            isNextDisabled={isAnimating || isNextDisabled}
            isPreviousDisabled={isAnimating || isPreviousDisabled}
            onFullscreenToggle={toggleFullscreen}
            onNext={goToNextSpread}
            onPrevious={goToPreviousSpread}
            onZoomChange={setZoom}
            totalPages={totalPages}
            zoom={zoom}
          />
        </div>
        <div className="lg:hidden">
          <CatalogControls
            currentPage={safeCurrentPageIndex + 1}
            isFullscreen={isFullscreen}
            isNextDisabled={isAnimating || safeCurrentPageIndex >= totalPages - 1}
            isPreviousDisabled={isAnimating || isPreviousDisabled}
            onFullscreenToggle={toggleFullscreen}
            onNext={goToNextPage}
            onPrevious={goToPreviousPage}
            onZoomChange={setZoom}
            totalPages={totalPages}
            zoom={zoom}
          />
        </div>
      </div>
    </section>
  );
}
