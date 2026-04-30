"use client";

import { useEffect, useRef, useState } from "react";
import type { CatalogFlipBookHandle } from "@/components/catalog/CatalogFlipBook";
import { CatalogFlipBook } from "@/components/catalog/CatalogFlipBook";
import { CatalogControls } from "@/components/catalog/CatalogControls";
import type { CatalogPageData } from "@/components/catalog/buildCatalogPages";

type CatalogViewerProps = {
  pages: CatalogPageData[];
};

type ZoomLevel = 100 | 125 | 150;

export function CatalogViewer({ pages }: CatalogViewerProps) {
  const [currentPageIndex, setCurrentPageIndex] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [isTurning, setIsTurning] = useState(false);
  const [zoom, setZoom] = useState<ZoomLevel>(100);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const flipBookRef = useRef<CatalogFlipBookHandle>(null);

  const totalPages = pages.length;
  const safeCurrentPageIndex = Math.min(currentPageIndex, Math.max(totalPages - 1, 0));

  useEffect(() => {
    function handleFullscreenChange() {
      setIsFullscreen(document.fullscreenElement === wrapperRef.current);
    }

    document.addEventListener("fullscreenchange", handleFullscreenChange);

    return () => document.removeEventListener("fullscreenchange", handleFullscreenChange);
  }, []);

  function flipNext() {
    flipBookRef.current?.flipNext();
  }

  function flipPrev() {
    flipBookRef.current?.flipPrev();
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
        <CatalogFlipBook
          onPageChange={setCurrentPageIndex}
          onTurningChange={setIsTurning}
          pages={pages}
          ref={flipBookRef}
          zoom={zoom}
        />

        <CatalogControls
          currentPage={safeCurrentPageIndex + 1}
          isFullscreen={isFullscreen}
          isNextDisabled={isTurning || safeCurrentPageIndex >= totalPages - 1}
          isPreviousDisabled={isTurning || safeCurrentPageIndex === 0}
          onFullscreenToggle={toggleFullscreen}
          onNext={flipNext}
          onPrevious={flipPrev}
          onZoomChange={setZoom}
          totalPages={totalPages}
          zoom={zoom}
        />
      </div>
    </section>
  );
}
