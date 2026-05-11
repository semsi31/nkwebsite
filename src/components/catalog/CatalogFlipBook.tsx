"use client";

import HTMLFlipBook from "react-pageflip";
import {
  forwardRef,
  useCallback,
  useEffect,
  useImperativeHandle,
  useRef,
  useState
} from "react";
import type { CatalogPageData } from "@/components/catalog/buildCatalogPages";
import { CatalogCategoryPage } from "@/components/catalog/CatalogCategoryPage";
import { CatalogCoverPage } from "@/components/catalog/CatalogCoverPage";
import { CatalogProductPage } from "@/components/catalog/CatalogProductPage";

export type CatalogFlipBookLayoutMode = "spread" | "single";

export type CatalogFlipBookHandle = {
  flipNext: () => void;
  flipPrev: () => void;
};

type CatalogFlipBookProps = {
  isFullscreen: boolean;
  onPageChange: (pageIndex: number) => void;
  /** Called when user-driven flip starts / ends so controls can debounce */
  onTurningChange?: (isTurning: boolean) => void;
  pages: CatalogPageData[];
  zoom: 50 | 100 | 125 | 150;
};

type PageFlipCorner = "top" | "bottom";

type PageFlipApi = {
  flipNext: (corner?: PageFlipCorner) => void;
  flipPrev: (corner?: PageFlipCorner) => void;
  getCurrentPageIndex: () => number;
};

type FlipBookHandle = {
  pageFlip: () => PageFlipApi | undefined;
};

type FlipEventData = number | string | undefined;

type FlipEvent = {
  data: FlipEventData;
};

type FlipStateEvent = {
  data: string;
};

const PAGE_ASPECT_RATIO = 3 / 4;
const MAX_BOOK_WIDTH = 1200;
const FLIPPING_TIME_MS = 820;
const DESKTOP_BREAKPOINT = 1024;

function clamp(value: number, min: number, max: number) {
  return Math.min(Math.max(value, min), max);
}

const CatalogFlipBookPage = forwardRef<
  HTMLDivElement,
  {
    compact: boolean;
    page: CatalogPageData;
  }
>(function CatalogFlipBookPage({ compact, page }, ref) {
  return (
    <div className="h-full w-full bg-white" ref={ref}>
      {page.type === "cover" ? (
        <CatalogCoverPage />
      ) : page.type === "category" ? (
        <CatalogCategoryPage
          categoryName={page.categoryName}
          compact={compact}
          description={page.description}
          productCount={page.productCount}
        />
      ) : (
        <CatalogProductPage categoryName={page.categoryName} compact={compact} products={page.products} />
      )}
    </div>
  );
});

export const CatalogFlipBook = forwardRef<CatalogFlipBookHandle, CatalogFlipBookProps>(
  function CatalogFlipBook({ isFullscreen, onPageChange, onTurningChange, pages, zoom }, ref) {
    const sceneRef = useRef<HTMLDivElement>(null);
    const flipBookRef = useRef<FlipBookHandle>(null);
    const [pageWidth, setPageWidth] = useState(360);
    const [pageHeight, setPageHeight] = useState(480);
    const [usePortrait, setUsePortrait] = useState(false);
    const [effectiveLayoutMode, setEffectiveLayoutMode] = useState<CatalogFlipBookLayoutMode>("spread");

    const zoomScale = zoom / 100;

    const computeSizes = useCallback(() => {
      const scene = sceneRef.current;

      if (!scene) {
        return;
      }

      const rect = scene.getBoundingClientRect();
      const horizontalPadding = window.innerWidth < DESKTOP_BREAKPOINT ? 20 : 32;
      const availableHeight = Math.max(360, rect.height - (isFullscreen ? 8 : 20));
      const availableWidth = Math.max(280, rect.width - horizontalPadding);
      const nextLayoutMode = availableWidth < DESKTOP_BREAKPOINT ? "single" : "spread";

      setEffectiveLayoutMode(nextLayoutMode);

      if (nextLayoutMode === "single") {
        const widthLimit = Math.min(availableWidth, isFullscreen ? 500 : 460);
        const targetWidth = clamp(
          Math.min(widthLimit, availableHeight * PAGE_ASPECT_RATIO),
          260,
          isFullscreen ? 500 : 460
        );
        const targetHeight = targetWidth / PAGE_ASPECT_RATIO;

        setUsePortrait(true);
        setPageWidth(Math.round(targetWidth));
        setPageHeight(Math.round(targetHeight));
        return;
      }

      const maxSpreadWidth = Math.min(MAX_BOOK_WIDTH, availableWidth);
      const widthLimit = Math.min(maxSpreadWidth / 2, availableHeight * PAGE_ASPECT_RATIO);
      const singlePageWidth = clamp(widthLimit, 280, 520);
      const targetHeight = singlePageWidth / PAGE_ASPECT_RATIO;

      setUsePortrait(false);
      setPageWidth(Math.round(singlePageWidth));
      setPageHeight(Math.round(targetHeight));
    }, [isFullscreen]);

    useEffect(() => {
      computeSizes();

      function handleResize() {
        computeSizes();
      }

      window.addEventListener("resize", handleResize);
      window.visualViewport?.addEventListener("resize", handleResize);

      return () => {
        window.removeEventListener("resize", handleResize);
        window.visualViewport?.removeEventListener("resize", handleResize);
      };
    }, [computeSizes]);

    useEffect(() => {
      if (!sceneRef.current || typeof ResizeObserver === "undefined") {
        return;
      }

      const observer = new ResizeObserver(() => computeSizes());

      observer.observe(sceneRef.current);

      return () => observer.disconnect();
    }, [computeSizes]);

    useImperativeHandle(ref, () => ({
      flipNext: () => {
        flipBookRef.current?.pageFlip()?.flipNext("bottom");
      },
      flipPrev: () => {
        flipBookRef.current?.pageFlip()?.flipPrev("bottom");
      }
    }));

    function parseFlipIndex(raw: FlipEventData): number | undefined {
      if (typeof raw === "number" && !Number.isNaN(raw)) {
        return raw;
      }

      if (typeof raw === "string") {
        const parsed = Number(raw);

        return Number.isNaN(parsed) ? undefined : parsed;
      }

      return undefined;
    }

    function handleFlip(event: FlipEvent) {
      const pageIndex = parseFlipIndex(event.data);

      if (typeof pageIndex === "number") {
        onPageChange(pageIndex);
      }
    }

    function handleChangeState(event: FlipStateEvent) {
      const state = event.data;

      if (state === "flipping" || state === "user_fold") {
        onTurningChange?.(true);
        return;
      }

      onTurningChange?.(false);
    }

    return (
      <div
        className={`relative z-10 flex w-full flex-1 overflow-auto px-2 sm:px-4 ${
          isFullscreen ? "min-h-0 items-start justify-start pt-2" : "min-h-[28rem] items-start justify-start pb-2"
        }`}
        ref={sceneRef}
      >
        <div
          className="mx-auto shrink-0"
          style={{
            height: pageHeight * zoomScale,
            minHeight: pageHeight * zoomScale,
            width: (usePortrait ? pageWidth : pageWidth * 2) * zoomScale
          }}
        >
          <div
            style={{
              transform: `scale(${zoomScale})`,
              transformOrigin: "top left",
              width: usePortrait ? pageWidth : pageWidth * 2
            }}
          >
            <HTMLFlipBook
              autoSize={false}
              className="mx-auto shadow-2xl shadow-slate-950/18"
              clickEventForward={false}
              disableFlipByClick={false}
              drawShadow
              flippingTime={FLIPPING_TIME_MS}
              height={pageHeight}
              maxHeight={pageHeight}
              maxShadowOpacity={0.35}
              maxWidth={pageWidth}
              minHeight={pageHeight}
              minWidth={pageWidth}
              mobileScrollSupport={false}
              onChangeState={handleChangeState}
              onFlip={handleFlip}
              ref={flipBookRef}
              showCover
              showPageCorners={false}
              size="stretch"
              startPage={0}
              startZIndex={0}
              style={{ touchAction: "none" }}
              swipeDistance={36}
              useMouseEvents
              usePortrait={usePortrait}
              width={pageWidth}
            >
              {pages.map((page) => (
                <CatalogFlipBookPage
                  compact={effectiveLayoutMode === "single" && pageHeight < 680}
                  key={page.id}
                  page={page}
                />
              ))}
            </HTMLFlipBook>
          </div>
        </div>
      </div>
    );
  }
);
