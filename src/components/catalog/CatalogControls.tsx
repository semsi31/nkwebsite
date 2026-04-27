type CatalogControlsProps = {
  currentPage: number;
  pageLabel?: string;
  isPreviousDisabled?: boolean;
  totalPages: number;
  onNext: () => void;
  onPrevious: () => void;
};

export function CatalogControls({
  currentPage,
  isPreviousDisabled = false,
  pageLabel,
  totalPages,
  onNext,
  onPrevious
}: CatalogControlsProps) {
  return (
    <div className="flex justify-center">
      <div className="inline-flex flex-wrap items-center justify-center gap-3 rounded-full border border-white/20 bg-white/95 p-2 shadow-2xl shadow-slate-950/20 backdrop-blur">
        <button
          aria-label="Önceki sayfa"
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-slate-200 bg-white text-xl font-black text-slate-700 transition duration-200 hover:border-cyan-300 hover:bg-cyan-50 disabled:cursor-not-allowed disabled:opacity-40"
          disabled={isPreviousDisabled}
          onClick={onPrevious}
          type="button"
        >
          ←
        </button>

        <div className="min-w-32 rounded-full bg-slate-950 px-4 py-2 text-center text-sm font-bold text-white">
          {pageLabel ?? `Sayfa ${currentPage} / ${totalPages}`}
        </div>

        <button
          aria-label="Sonraki sayfa"
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-cyan-700 text-xl font-black text-white transition duration-200 hover:bg-cyan-800 disabled:cursor-not-allowed disabled:opacity-40"
          disabled={currentPage === totalPages}
          onClick={onNext}
          type="button"
        >
          →
        </button>

      </div>
    </div>
  );
}
