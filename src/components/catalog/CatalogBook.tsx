"use client";

import HTMLFlipBook from "react-pageflip";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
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

type PageFlipApi = {
  flipNext: () => void;
  flipPrev: () => void;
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
    };

const ITEMS_PER_PAGE = 4;

function chunkItems(items: CatalogPageItem[], size: number): CatalogPageItem[][] {
  const chunks: CatalogPageItem[][] = [];

  for (let index = 0; index < items.length; index += size) {
    chunks.push(items.slice(index, index + size));
  }

  return chunks;
}

function createCatalogPages(items: CatalogPageItem[]): CatalogBookPage[] {
  const groupedItems = items.reduce<Record<string, CatalogPageItem[]>>((groups, item) => {
    const categoryItems = groups[item.categoryName] ?? [];
    groups[item.categoryName] = [...categoryItems, item];

    return groups;
  }, {});

  return Object.entries(groupedItems).flatMap(([categoryName, categoryItems]) => [
    { type: "category" as const, categoryName, productCount: categoryItems.length },
    ...chunkItems(categoryItems, ITEMS_PER_PAGE).map((pageItems) => ({
      type: "products" as const,
      categoryName,
      items: pageItems
    }))
  ]);
}

export function CatalogBook({ items }: CatalogBookProps) {
  const [currentPage, setCurrentPage] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [isCompact, setIsCompact] = useState(false);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const flipBookRef = useRef<FlipBookHandle>(null);
  const catalogPages = useMemo(() => createCatalogPages(items), [items]);
  const totalInnerPages = catalogPages.length;
  const isCoverView = currentPage === 0;

  useEffect(() => {
    const mediaQuery = window.matchMedia("(max-width: 767px)");
    const updateViewportMode = () => setIsCompact(mediaQuery.matches);

    updateViewportMode();
    mediaQuery.addEventListener("change", updateViewportMode);

    return () => mediaQuery.removeEventListener("change", updateViewportMode);
  }, []);

  useEffect(() => {
    function handleFullscreenChange() {
      setIsFullscreen(document.fullscreenElement === wrapperRef.current);
    }

    document.addEventListener("fullscreenchange", handleFullscreenChange);

    return () => document.removeEventListener("fullscreenchange", handleFullscreenChange);
  }, []);

  function goToPreviousPage() {
    flipBookRef.current?.pageFlip()?.flipPrev();
  }

  function goToNextPage() {
    flipBookRef.current?.pageFlip()?.flipNext();
  }

  function handleFlip(event: { data: number }) {
    setCurrentPage(event.data);
  }

  function handleInit(event: { page: number }) {
    setCurrentPage(event.page);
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
      className={`flex h-screen flex-col overflow-hidden animate-[catalog-fade-in_450ms_ease-out] ${
        isFullscreen
          ? "bg-gradient-to-br from-slate-950 via-slate-900 to-cyan-950"
          : "bg-gradient-to-br from-slate-950 via-slate-900 to-cyan-950"
      }`}
      ref={wrapperRef}
    >
      <div className="flex h-14 shrink-0 items-center justify-between border-b border-white/10 bg-slate-950/85 px-3 text-white backdrop-blur sm:px-5">
        <div className="flex items-center gap-2.5">
          <Image
            alt="NK Hijyen"
            className="h-9 w-9 rounded-xl object-cover shadow-lg shadow-slate-950/30"
            height={36}
            src="/logo.jpg"
            width={36}
          />
          <p className="text-sm font-bold tracking-tight sm:text-base">NK Hijyen Katalog</p>
        </div>
        <div className="flex items-center gap-2">
          <button
            className="rounded-full border border-white/15 bg-white/10 px-4 py-2 text-xs font-bold text-white transition hover:bg-white/20 sm:text-sm"
            onClick={toggleFullscreen}
            type="button"
          >
            {isFullscreen ? "Tam ekrandan çık" : "Tam ekran"}
          </button>
          <Link
            className="rounded-full bg-white px-4 py-2 text-xs font-bold text-slate-950 transition hover:bg-cyan-50 sm:text-sm"
            href="/"
          >
            Kapat
          </Link>
        </div>
      </div>

      <div className="flex min-h-0 flex-1 flex-col justify-center gap-3 overflow-hidden p-2 sm:p-3 lg:p-4">
        <div className="min-h-0 select-none overflow-hidden rounded-[2rem] border border-white/15 bg-[radial-gradient(circle_at_10%_10%,rgba(34,211,238,0.22),transparent_22rem),linear-gradient(135deg,#e2e8f0,#ffffff_45%,#dff8ef)] p-2 shadow-2xl shadow-slate-950/40 [-moz-user-select:none] [-ms-user-select:none] [-webkit-user-select:none] [user-select:none] sm:p-3 lg:p-4">
          <div
            className="relative mx-auto flex h-full max-w-[1500px] select-none justify-center overflow-hidden rounded-[1.5rem] bg-white/55 p-2 [perspective:3000px] [-moz-user-select:none] [-ms-user-select:none] [-webkit-user-select:none] [user-select:none] md:p-4"
            onDragStart={(event) => event.preventDefault()}
            onMouseDown={() => window.getSelection()?.removeAllRanges()}
            onTouchStart={() => window.getSelection()?.removeAllRanges()}
          >
            {!isCoverView ? (
              <div className="pointer-events-none absolute inset-y-8 left-1/2 z-10 hidden w-8 -translate-x-1/2 bg-gradient-to-r from-transparent via-slate-950/20 to-transparent blur-lg md:block" />
            ) : null}
            <div className="pointer-events-none absolute inset-x-12 bottom-4 hidden h-8 rounded-full bg-slate-950/20 blur-2xl md:block" />
            <HTMLFlipBook
              autoSize
              className="mx-auto animate-[catalog-fade-in_350ms_ease-out]"
              clickEventForward={false}
              disableFlipByClick
              drawShadow
              flippingTime={950}
              height={780}
              maxHeight={840}
              maxShadowOpacity={0.24}
              maxWidth={720}
              minHeight={560}
              minWidth={320}
              mobileScrollSupport
              onFlip={handleFlip}
              onInit={handleInit}
              renderOnlyPageLengthChange
              showCover
              showPageCorners={false}
              size="stretch"
              startPage={0}
              startZIndex={1}
              style={{}}
              swipeDistance={30}
              useMouseEvents
              usePortrait={isCompact}
              width={660}
              ref={flipBookRef}
            >
              <CatalogCover />
              {catalogPages.map((page, index) =>
                page.type === "category" ? (
                  <CatalogCategoryDivider
                    categoryName={page.categoryName}
                    key={`${page.categoryName}-divider-${index}`}
                    pageNumber={index + 1}
                    productCount={page.productCount}
                  />
                ) : (
                  <CatalogPage
                    categoryName={page.categoryName}
                    items={page.items}
                    key={`${page.categoryName}-${page.items.map((item) => item.id).join("-")}`}
                    pageNumber={index + 1}
                  />
                )
              )}
            </HTMLFlipBook>
          </div>
        </div>

        <CatalogControls
          currentPage={currentPage}
          isPreviousDisabled={isCoverView}
          onNext={goToNextPage}
          onPrevious={goToPreviousPage}
          pageLabel={isCoverView ? "Kapak" : undefined}
          totalPages={totalInnerPages}
        />
      </div>
    </div>
  );
}
