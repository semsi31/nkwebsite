"use client";

import { useEffect, useRef, useState } from "react";
import type { CatalogFlipBookHandle } from "@/components/catalog/CatalogFlipBook";
import { CatalogFlipBook } from "@/components/catalog/CatalogFlipBook";
import { CatalogControls } from "@/components/catalog/CatalogControls";
import type { CatalogPageData } from "@/components/catalog/buildCatalogPages";

type CatalogViewerProps = {
  pages: CatalogPageData[];
};

type ZoomLevel = 50 | 100 | 125 | 150;

export function CatalogViewer({ pages }: CatalogViewerProps) {
  const [currentPageIndex, setCurrentPageIndex] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [isCssFullscreen, setIsCssFullscreen] = useState(false);
  const [isTurning, setIsTurning] = useState(false);
  const [zoom, setZoom] = useState<ZoomLevel>(100);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const flipBookRef = useRef<CatalogFlipBookHandle>(null);

  const totalPages = pages.length;
  const safeCurrentPageIndex = Math.min(currentPageIndex, Math.max(totalPages - 1, 0));

  useEffect(() => {
    function handleFullscreenChange() {
      const browserFullscreen = document.fullscreenElement === wrapperRef.current;

      setIsFullscreen(browserFullscreen);

      if (!browserFullscreen) {
        setIsCssFullscreen(false);
      }
    }

    document.addEventListener("fullscreenchange", handleFullscreenChange);

    return () => document.removeEventListener("fullscreenchange", handleFullscreenChange);
  }, []);

  useEffect(() => {
    if (!isCssFullscreen) {
      return;
    }

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    function closeOnEscape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setIsCssFullscreen(false);
      }
    }

    document.addEventListener("keydown", closeOnEscape);

    return () => {
      document.body.style.overflow = originalOverflow;
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, [isCssFullscreen]);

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

    if (document.fullscreenElement === wrapperRef.current) {
      await document.exitFullscreen();
      return;
    }

    if (isCssFullscreen) {
      setIsCssFullscreen(false);
      return;
    }

    try {
      if (wrapperRef.current.requestFullscreen) {
        await wrapperRef.current.requestFullscreen();
        return;
      }
    } catch {
      // Mobile browsers may reject the Fullscreen API. Fall back to a fixed viewport mode.
    }

    setIsCssFullscreen(true);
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

  const isFullscreenMode = isFullscreen || isCssFullscreen;
  const fullscreenLayoutClass =
    "fixed inset-0 z-[70] flex h-[100dvh] min-h-[100dvh] flex-col overflow-hidden bg-slate-100 pt-[env(safe-area-inset-top)] pb-[calc(env(safe-area-inset-bottom)+5.25rem)]";
  const normalLayoutClass =
    "flex min-h-[calc(100dvh-7rem)] flex-col overflow-y-auto pt-4 pb-[calc(env(safe-area-inset-bottom)+1rem)] sm:pt-6";

  return (
    <section
      className={`bg-gradient-to-br from-slate-100 via-white to-cyan-50 ${
        isFullscreenMode ? fullscreenLayoutClass : normalLayoutClass
      }`}
      ref={wrapperRef}
    >
      <div className="mx-auto flex min-h-0 w-full max-w-[1320px] flex-1 flex-col justify-center gap-4">
        <CatalogFlipBook
          isFullscreen={isFullscreenMode}
          onPageChange={setCurrentPageIndex}
          onTurningChange={setIsTurning}
          pages={pages}
          ref={flipBookRef}
          zoom={zoom}
        />

        <CatalogControls
          currentPage={safeCurrentPageIndex + 1}
          isFullscreen={isFullscreenMode}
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
