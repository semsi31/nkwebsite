type CatalogControlsProps = {
  currentPage: number;
  isFullscreen: boolean;
  isPreviousDisabled?: boolean;
  isNextDisabled?: boolean;
  onFullscreenToggle: () => void;
  onNext: () => void;
  onPrevious: () => void;
  onZoomChange: (zoom: 100 | 125 | 150) => void;
  totalPages: number;
  zoom: 100 | 125 | 150;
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
  return (
    <div className="relative z-30 flex shrink-0 justify-center px-4 pb-5 pointer-events-auto">
      <div className="flex max-w-full flex-wrap items-center justify-center gap-2 rounded-3xl border border-slate-200 bg-white/95 p-2 shadow-xl shadow-slate-950/10 backdrop-blur">
        <button
          aria-label="Önceki sayfa"
          className="flex h-11 w-11 shrink-0 touch-manipulation items-center justify-center rounded-full border border-slate-200 bg-white text-xl font-black text-slate-700 transition hover:border-cyan-300 hover:bg-cyan-50 disabled:cursor-not-allowed disabled:opacity-40"
          disabled={isPreviousDisabled}
          onClick={onPrevious}
          type="button"
        >
          ←
        </button>

        <span className="min-w-20 px-1 text-center text-sm font-bold text-slate-600">
          {currentPage} / {totalPages}
        </span>

        <button
          aria-label="Sonraki sayfa"
          className="flex h-11 w-11 shrink-0 touch-manipulation items-center justify-center rounded-full bg-cyan-700 text-xl font-black text-white transition hover:bg-cyan-800 disabled:cursor-not-allowed disabled:opacity-40"
          disabled={isNextDisabled}
          onClick={onNext}
          type="button"
        >
          →
        </button>

        <div className="mx-1 h-8 w-px bg-slate-200" />

        {[100, 125, 150].map((zoomValue) => (
          <button
            className={`min-h-11 rounded-full px-3 text-xs font-black transition ${
              zoom === zoomValue
                ? "bg-slate-950 text-white"
                : "border border-slate-200 bg-white text-slate-600 hover:border-cyan-300 hover:bg-cyan-50"
            }`}
            key={zoomValue}
            onClick={() => onZoomChange(zoomValue as 100 | 125 | 150)}
            type="button"
          >
            {zoomValue}%
          </button>
        ))}

        <button
          className="min-h-11 rounded-full border border-slate-200 bg-white px-4 text-xs font-black text-slate-700 transition hover:border-cyan-300 hover:bg-cyan-50"
          onClick={onFullscreenToggle}
          type="button"
        >
          {isFullscreen ? "Çıkış" : "Tam ekran"}
        </button>
      </div>
    </div>
  );
}
