type CatalogControlsProps = {
  currentPage: number;
  isFullscreen: boolean;
  isPreviousDisabled?: boolean;
  isNextDisabled?: boolean;
  onFullscreenToggle: () => void;
  onNext: () => void;
  onPrevious: () => void;
  onZoomChange: (zoom: 50 | 100 | 125 | 150) => void;
  totalPages: number;
  zoom: 50 | 100 | 125 | 150;
};

export function CatalogControls({
  currentPage,
  isFullscreen,
  isPreviousDisabled = false,
  isNextDisabled = false,
  onFullscreenToggle,
  onNext,
  onPrevious,
  onZoomChange,
  totalPages,
  zoom
}: CatalogControlsProps) {
  const containerClass = isFullscreen
    ? "fixed inset-x-0 bottom-0 z-40 px-3 pb-[calc(env(safe-area-inset-bottom)+0.75rem)] pointer-events-none"
    : "relative z-30 px-3 pb-[calc(env(safe-area-inset-bottom)+1rem)] pointer-events-none sm:pb-5";

  return (
    <div className={`flex shrink-0 justify-center ${containerClass}`}>
      <div className="pointer-events-auto flex w-full max-w-[22rem] flex-nowrap items-center justify-center gap-1.5 rounded-full border border-slate-200 bg-white/95 p-1.5 shadow-xl shadow-slate-950/10 backdrop-blur sm:max-w-full sm:gap-2 sm:p-2">
        <button
          aria-label="Önceki sayfa"
          className="flex h-10 w-10 shrink-0 touch-manipulation items-center justify-center rounded-full border border-slate-200 bg-white text-lg font-black text-slate-700 transition hover:border-cyan-300 hover:bg-cyan-50 disabled:cursor-not-allowed disabled:opacity-40 sm:h-11 sm:w-11 sm:text-xl"
          disabled={isPreviousDisabled}
          onClick={onPrevious}
          type="button"
        >
          ←
        </button>

        <span className="min-w-14 shrink-0 px-1 text-center text-xs font-bold text-slate-600 sm:min-w-20 sm:text-sm">
          {currentPage} / {totalPages}
        </span>

        <button
          aria-label="Sonraki sayfa"
          className="flex h-10 w-10 shrink-0 touch-manipulation items-center justify-center rounded-full bg-cyan-700 text-lg font-black text-white transition hover:bg-cyan-800 disabled:cursor-not-allowed disabled:opacity-40 sm:h-11 sm:w-11 sm:text-xl"
          disabled={isNextDisabled}
          onClick={onNext}
          type="button"
        >
          →
        </button>

        <div className="mx-1 h-8 w-px bg-slate-200" />

        <label className="sr-only" htmlFor="catalog-mobile-zoom">
          Zoom seviyesi
        </label>
        <select
          className="h-10 shrink-0 rounded-full border border-slate-200 bg-white px-2 text-xs font-black text-slate-700 outline-none transition hover:border-cyan-300 focus:border-cyan-500 focus:ring-2 focus:ring-cyan-100 sm:h-11 sm:px-3"
          id="catalog-mobile-zoom"
          onChange={(event) => onZoomChange(Number(event.target.value) as 50 | 100 | 125 | 150)}
          value={zoom}
        >
          {[50, 100, 125, 150].map((zoomValue) => (
            <option key={zoomValue} value={zoomValue}>
              {zoomValue}%
            </option>
          ))}
        </select>

        <button
          className="h-10 shrink-0 rounded-full border border-slate-200 bg-white px-3 text-xs font-black text-slate-700 transition hover:border-cyan-300 hover:bg-cyan-50 sm:h-11 sm:px-4"
          onClick={onFullscreenToggle}
          type="button"
        >
          {isFullscreen ? "Çıkış" : "Tam ekran"}
        </button>
      </div>
    </div>
  );
}
