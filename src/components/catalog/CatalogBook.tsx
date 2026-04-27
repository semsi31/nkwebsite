"use client";

import HTMLFlipBook from "react-pageflip";
import Image from "next/image";
import Link from "next/link";
import { type TouchEvent, useEffect, useMemo, useRef, useState } from "react";
import { CatalogCategoryDivider } from "@/components/catalog/CatalogCategoryDivider";
import { CatalogCover } from "@/components/catalog/CatalogCover";
import { CatalogControls } from "@/components/catalog/CatalogControls";
import { CatalogPage, type CatalogPageItem } from "@/components/catalog/CatalogPage";

type CatalogBookProps = {
  items: CatalogPageItem[];
};

type FlipBookHandle = {
  pageFlip: () => PageFlipApi | undefined;
};

type PageFlipCorner = "top" | "bottom";

type PageFlipApi = {
  flip: (page: number, corner?: PageFlipCorner) => void;
  getCurrentPageIndex: () => number;
  getSettings: () => {
    disableFlipByClick: boolean;
  };
};

type PageDirection = "prev" | "next";

type PageTurnState = {
  direction: PageDirection;
  targetPageIndex: number;
};

type PageFlipEventData =
  | number
  | string
  | {
      page?: number;
    };

type PageFlipEvent = {
  data?: PageFlipEventData;
  page?: number;
  object?: PageFlipApi;
};

type CatalogBookPage =
  | {
      type: "category";
      categoryName: string;
      productCount: number;
    }
  | {
      type: "products";
      categoryName: string;
      items: CatalogPageItem[];
      startIndex: number;
    };

const DESKTOP_ITEMS_PER_PAGE = 4;
const MOBILE_ITEMS_PER_PAGE = 4;
const MOBILE_BREAKPOINT = 768;
const PAGE_ASPECT_RATIO = 660 / 780;
const MOBILE_PAGE_ASPECT_RATIO = 380 / 660;
const FLIPPING_TIME_MS = 950;
const PAGE_SYNC_DELAY_MS = FLIPPING_TIME_MS + 50;
const SWIPE_DISTANCE_PX = 30;
const INITIAL_BOOK_SIZE = {
  width: 360,
  height: 426
};

type BookSize = typeof INITIAL_BOOK_SIZE;

function chunkItems(items: CatalogPageItem[], size: number): CatalogPageItem[][] {
  const chunks: CatalogPageItem[][] = [];

  for (let index = 0; index < items.length; index += size) {
    chunks.push(items.slice(index, index + size));
  }

  return chunks;
}

function createCatalogPages(items: CatalogPageItem[], itemsPerPage: number): CatalogBookPage[] {
  const groupedItems = items.reduce<Record<string, CatalogPageItem[]>>((groups, item) => {
    const categoryItems = groups[item.categoryName] ?? [];
    groups[item.categoryName] = [...categoryItems, item];

    return groups;
  }, {});

  return Object.entries(groupedItems).flatMap(([categoryName, categoryItems]) => [
    { type: "category" as const, categoryName, productCount: categoryItems.length },
    ...chunkItems(categoryItems, itemsPerPage).map((pageItems, pageIndex) => ({
      type: "products" as const,
      categoryName,
      items: pageItems,
      startIndex: pageIndex * itemsPerPage
    }))
  ]);
}

export function CatalogBook({ items }: CatalogBookProps) {
  const [currentPageIndex, setCurrentPageIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const [pageTurn, setPageTurn] = useState<PageTurnState | null>(null);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [isCompact, setIsCompact] = useState(false);
  const [bookSize, setBookSize] = useState<BookSize>(INITIAL_BOOK_SIZE);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const flipBookRef = useRef<FlipBookHandle>(null);
  const touchStartXRef = useRef<number | null>(null);
  const pageTurnTimeoutRef = useRef<number | null>(null);
  const itemsPerPage = isCompact ? MOBILE_ITEMS_PER_PAGE : DESKTOP_ITEMS_PER_PAGE;
  const catalogPages = useMemo(() => createCatalogPages(items, itemsPerPage), [items, itemsPerPage]);
  const totalInnerPages = catalogPages.length;
  const totalBookPages = totalInnerPages + 1;
  const lastBookPageIndex = totalBookPages - 1;
  const pageStep = isCompact ? 1 : 2;
  const lastNavigablePageIndex = lastBookPageIndex - (lastBookPageIndex % pageStep);

  function clampPage(page: number) {
    return Math.min(Math.max(page, 0), lastBookPageIndex);
  }

  function getCurrentBookPage(api: PageFlipApi | undefined) {
    const apiPage = api?.getCurrentPageIndex();

    return typeof apiPage === "number" && !Number.isNaN(apiPage) ? clampPage(apiPage) : currentPageIndex;
  }

  function getNavigationSourcePage(api: PageFlipApi | undefined) {
    if (typeof currentPageIndex === "number" && !Number.isNaN(currentPageIndex)) {
      return clampPage(currentPageIndex);
    }

    return getCurrentBookPage(api);
  }

  useEffect(() => {
    function calculateBookSize(): BookSize {
      const viewportWidth = window.innerWidth;
      const viewportHeight = window.innerHeight;
      const compact = viewportWidth < MOBILE_BREAKPOINT;
      const pageAspectRatio = compact ? MOBILE_PAGE_ASPECT_RATIO : PAGE_ASPECT_RATIO;
      const horizontalChrome = compact ? 24 : 64;
      const verticalChrome = compact ? 112 : 172;
      const availableWidth = Math.max(280, viewportWidth - horizontalChrome);
      const availableHeight = Math.max(360, viewportHeight - verticalChrome);
      const maxPageWidth = compact
        ? Math.min(availableWidth, 380)
        : Math.min(availableWidth / 2, 660);
      const maxPageHeight = Math.min(availableHeight, compact ? 760 : 780);
      const widthFromHeight = Math.floor(maxPageHeight * pageAspectRatio);
      const width = Math.max(280, Math.floor(Math.min(maxPageWidth, widthFromHeight)));
      const height = Math.max(compact ? 520 : 360, Math.floor(width / pageAspectRatio));

      return { width, height };
    }

    function updateViewportMode() {
      setIsCompact(window.innerWidth < MOBILE_BREAKPOINT);
      setBookSize(calculateBookSize());
    }

    updateViewportMode();
    window.addEventListener("resize", updateViewportMode);
    window.addEventListener("orientationchange", updateViewportMode);

    return () => {
      window.removeEventListener("resize", updateViewportMode);
      window.removeEventListener("orientationchange", updateViewportMode);
    };
  }, []);

  useEffect(() => {
    function handleFullscreenChange() {
      setIsFullscreen(document.fullscreenElement === wrapperRef.current);
    }

    document.addEventListener("fullscreenchange", handleFullscreenChange);

    return () => document.removeEventListener("fullscreenchange", handleFullscreenChange);
  }, []);

  useEffect(() => {
    return () => {
      if (pageTurnTimeoutRef.current !== null) {
        window.clearTimeout(pageTurnTimeoutRef.current);
      }
    };
  }, []);

  function getEventPage(event: PageFlipEvent): number | undefined {
    if (typeof event.data === "number") {
      return event.data;
    }

    if (typeof event.data === "string") {
      const parsedPage = Number(event.data);

      return Number.isNaN(parsedPage) ? undefined : parsedPage;
    }

    if (typeof event.data?.page === "number") {
      return event.data.page;
    }

    if (typeof event.page === "number") {
      return event.page;
    }

    return event.object?.getCurrentPageIndex();
  }

  function setSafeCurrentPage(page: number | undefined) {
    if (typeof page !== "number" || Number.isNaN(page)) {
      setCurrentPageIndex(0);
      return;
    }

    setCurrentPageIndex(clampPage(page));
  }

  function finishPageTurn(fallbackPage: number, readApiPage: boolean) {
    const targetPage = clampPage(fallbackPage);

    if (pageTurnTimeoutRef.current !== null) {
      window.clearTimeout(pageTurnTimeoutRef.current);
    }

    pageTurnTimeoutRef.current = window.setTimeout(() => {
      const apiPageIndex = readApiPage ? flipBookRef.current?.pageFlip()?.getCurrentPageIndex() : undefined;

      setSafeCurrentPage(apiPageIndex ?? targetPage);
      setIsAnimating(false);
      setPageTurn(null);
      pageTurnTimeoutRef.current = null;
    }, PAGE_SYNC_DELAY_MS);
  }

  function flipToPageWithDefaultAnimation(api: PageFlipApi, targetPage: number) {
    const settings = api.getSettings();
    const originalDisableFlipByClick = settings.disableFlipByClick;

    try {
      settings.disableFlipByClick = false;
      api.flip(targetPage, "bottom");
    } finally {
      settings.disableFlipByClick = originalDisableFlipByClick;
    }
  }

  function getTargetPageIndex(direction: PageDirection, sourcePage: number) {
    return clampPage(sourcePage + (direction === "next" ? pageStep : -pageStep));
  }

  function isNavigationBlocked(direction: PageDirection, sourcePage: number) {
    return direction === "next"
      ? sourcePage >= lastNavigablePageIndex
      : sourcePage === 0;
  }

  function goToPage(direction: PageDirection) {
    const api = flipBookRef.current?.pageFlip();
    const sourcePage = getNavigationSourcePage(api);
    const targetPage = getTargetPageIndex(direction, sourcePage);

    if (isNavigationBlocked(direction, sourcePage) || isAnimating) {
      return;
    }

    setIsAnimating(true);
    setPageTurn({ direction, targetPageIndex: targetPage });

    if (isCompact) {
      finishPageTurn(targetPage, false);
      return;
    }

    if (!api) {
      setIsAnimating(false);
      setPageTurn(null);
      return;
    }

    flipToPageWithDefaultAnimation(api, targetPage);
    finishPageTurn(targetPage, true);
  }

  function goToPreviousPage() {
    goToPage("prev");
  }

  function goToNextPage() {
    goToPage("next");
  }

  function handleMobileTouchStart(event: TouchEvent<HTMLDivElement>) {
    touchStartXRef.current = event.touches[0]?.clientX ?? null;
  }

  function handleMobileTouchEnd(event: TouchEvent<HTMLDivElement>) {
    const touchStartX = touchStartXRef.current;
    const touchEndX = event.changedTouches[0]?.clientX;

    touchStartXRef.current = null;

    if (typeof touchStartX !== "number" || typeof touchEndX !== "number") {
      return;
    }

    const distanceX = touchEndX - touchStartX;

    if (Math.abs(distanceX) < SWIPE_DISTANCE_PX) {
      return;
    }

    goToPage(distanceX < 0 ? "next" : "prev");
  }

  function renderCatalogBookPage(pageIndex: number, keySuffix: string) {
    const safePageIndex = clampPage(pageIndex);

    if (safePageIndex === 0) {
      return <CatalogCover key={`cover-${keySuffix}`} />;
    }

    const page = catalogPages[safePageIndex - 1];

    if (!page) {
      return <CatalogCover key={`fallback-cover-${keySuffix}`} />;
    }

    if (page.type === "category") {
      return (
        <CatalogCategoryDivider
          categoryName={page.categoryName}
          key={`${page.categoryName}-divider-${keySuffix}`}
          productCount={page.productCount}
        />
      );
    }

    return (
      <CatalogPage
        categoryName={page.categoryName}
        items={page.items}
        key={`${page.categoryName}-${page.items.map((item) => item.id).join("-")}-${keySuffix}`}
        startProductNumber={page.startIndex + 1}
      />
    );
  }

  function handleFlip(event: PageFlipEvent) {
    setSafeCurrentPage(getEventPage(event));
  }

  function handleInit(event: PageFlipEvent) {
    setSafeCurrentPage(getEventPage(event));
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

  if (items.length === 0) {
    return (
      <div className="rounded-[2rem] border border-dashed border-cyan-200 bg-white/85 p-10 text-center shadow-sm">
        <p className="font-medium text-slate-700">Katalogda gösterilecek ürün bulunamadı.</p>
      </div>
    );
  }

  return (
    <div
      className={`flex h-dvh w-full max-w-full flex-col overflow-hidden overflow-x-hidden animate-[catalog-fade-in_450ms_ease-out] ${
        isFullscreen
          ? "bg-gradient-to-br from-slate-950 via-slate-900 to-cyan-950"
          : "bg-gradient-to-br from-slate-950 via-slate-900 to-cyan-950"
      }`}
      ref={wrapperRef}
    >
      <div className="flex h-12 shrink-0 items-center justify-between gap-2 overflow-hidden border-b border-white/10 bg-slate-950/85 px-2.5 text-white backdrop-blur sm:h-14 sm:px-5">
        <div className="flex min-w-0 items-center gap-2 sm:gap-2.5">
          <Image
            alt="NK Hijyen"
            className="h-8 w-8 shrink-0 rounded-xl object-cover shadow-lg shadow-slate-950/30 sm:h-9 sm:w-9"
            height={36}
            src="/logo.jpg"
            width={36}
          />
          <p className="truncate text-xs font-bold tracking-tight min-[380px]:text-sm sm:text-base">NK Hijyen Katalog</p>
        </div>
        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          <button
            className="min-h-9 rounded-full border border-white/15 bg-white/10 px-3 py-2 text-[11px] font-bold text-white transition hover:bg-white/20 sm:min-h-10 sm:px-4 sm:text-sm"
            onClick={toggleFullscreen}
            type="button"
          >
            {isFullscreen ? "Tam ekrandan çık" : "Tam ekran"}
          </button>
          <Link
            className="flex min-h-9 items-center rounded-full bg-white px-3 py-2 text-[11px] font-bold text-slate-950 transition hover:bg-cyan-50 sm:min-h-10 sm:px-4 sm:text-sm"
            href="/"
          >
            Kapat
          </Link>
        </div>
      </div>

      <div className="flex min-h-0 flex-1 flex-col justify-start gap-1 overflow-hidden overflow-x-hidden px-2 pb-1 pt-2 sm:justify-center sm:gap-3 sm:p-3 lg:p-4">
        <div className="mx-auto flex min-h-0 w-full max-w-[calc(100vw-12px)] select-none overflow-hidden rounded-[1.5rem] border border-cyan-100/70 bg-[radial-gradient(circle_at_10%_10%,rgba(34,211,238,0.22),transparent_22rem),linear-gradient(135deg,#e2e8f0,#ffffff_45%,#dff8ef)] p-1.5 shadow-2xl shadow-slate-950/40 [-moz-user-select:none] [-ms-user-select:none] [-webkit-user-select:none] [user-select:none] sm:max-w-[1500px] sm:rounded-[2rem] sm:border-white/15 sm:p-3 lg:p-4">
          <div
            className="relative mx-auto flex h-full w-full max-w-full touch-pan-y select-none justify-center overflow-hidden rounded-[1.25rem] bg-white/55 p-1 [-moz-user-select:none] [-ms-user-select:none] [-webkit-user-select:none] [user-select:none] sm:rounded-[1.5rem] sm:p-2 md:p-4"
            onDragStart={(event) => event.preventDefault()}
            onMouseDown={() => window.getSelection()?.removeAllRanges()}
            onTouchStart={() => window.getSelection()?.removeAllRanges()}
          >
            {isCompact ? (
              <div
                className="catalog-mobile-page-stage relative mx-auto max-w-full overflow-hidden rounded-sm"
                onTouchEnd={handleMobileTouchEnd}
                onTouchStart={handleMobileTouchStart}
                style={{ width: bookSize.width, height: bookSize.height }}
              >
                {pageTurn ? (
                  <div className="catalog-mobile-page-layer absolute inset-0 z-[1]">
                    {renderCatalogBookPage(pageTurn.targetPageIndex, "target")}
                  </div>
                ) : null}
                <div
                  className={`catalog-mobile-page-layer absolute inset-0 ${
                    pageTurn
                      ? pageTurn.direction === "next"
                        ? "catalog-mobile-page-layer--turning-next"
                        : "catalog-mobile-page-layer--turning-prev"
                      : "z-[2]"
                  }`}
                >
                  {renderCatalogBookPage(currentPageIndex, "current")}
                </div>
              </div>
            ) : (
              <HTMLFlipBook
                autoSize
                className="mx-auto max-w-full animate-[catalog-fade-in_350ms_ease-out]"
                clickEventForward={false}
                disableFlipByClick
                drawShadow
                flippingTime={FLIPPING_TIME_MS}
                height={bookSize.height}
                key={`${isCompact ? "single" : "spread"}-${bookSize.width}-${bookSize.height}`}
                maxHeight={bookSize.height}
                maxShadowOpacity={0.24}
                maxWidth={bookSize.width}
                minHeight={bookSize.height}
                minWidth={bookSize.width}
                mobileScrollSupport={false}
                onFlip={handleFlip}
                onInit={handleInit}
                renderOnlyPageLengthChange
                showCover={false}
                showPageCorners={false}
                size="stretch"
                startPage={clampPage(currentPageIndex)}
                startZIndex={1}
                style={{}}
                swipeDistance={30}
                useMouseEvents
                usePortrait={isCompact}
                width={bookSize.width}
                ref={flipBookRef}
              >
                <CatalogCover />
                {catalogPages.map((page, index) =>
                  page.type === "category" ? (
                    <CatalogCategoryDivider
                      categoryName={page.categoryName}
                      key={`${page.categoryName}-divider-${index}`}
                      productCount={page.productCount}
                    />
                  ) : (
                    <CatalogPage
                      categoryName={page.categoryName}
                      items={page.items}
                      key={`${page.categoryName}-${page.items.map((item) => item.id).join("-")}`}
                      startProductNumber={page.startIndex + 1}
                    />
                  )
                )}
              </HTMLFlipBook>
            )}
          </div>
        </div>

        <CatalogControls
          isPreviousDisabled={isAnimating || currentPageIndex === 0}
          isNextDisabled={isAnimating || currentPageIndex >= lastNavigablePageIndex}
          onNext={goToNextPage}
          onPrevious={goToPreviousPage}
        />
      </div>
    </div>
  );
}
