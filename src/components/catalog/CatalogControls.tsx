type CatalogControlsProps = {
  isPreviousDisabled?: boolean;
  isNextDisabled?: boolean;
  onNext: () => void;
  onPrevious: () => void;
};

export function CatalogControls({
  isPreviousDisabled = false,
  isNextDisabled = false,
  onNext,
  onPrevious
}: CatalogControlsProps) {
  return (
    <div className="flex shrink-0 justify-center pb-0">
      <div className="inline-flex items-center justify-center gap-3 rounded-full border border-white/20 bg-white/95 p-1.5 shadow-2xl shadow-slate-950/20 backdrop-blur sm:p-2">
        <button
          aria-label="Önceki sayfa"
          className="flex h-11 w-11 shrink-0 touch-manipulation items-center justify-center rounded-full border border-slate-200 bg-white text-xl font-black text-slate-700 transition duration-200 hover:border-cyan-300 hover:bg-cyan-50 disabled:cursor-not-allowed disabled:opacity-40"
          disabled={isPreviousDisabled}
          onClick={onPrevious}
          type="button"
        >
          ←
        </button>

        <button
          aria-label="Sonraki sayfa"
          className="flex h-11 w-11 shrink-0 touch-manipulation items-center justify-center rounded-full bg-cyan-700 text-xl font-black text-white transition duration-200 hover:bg-cyan-800 disabled:cursor-not-allowed disabled:opacity-40"
          disabled={isNextDisabled}
          onClick={onNext}
          type="button"
        >
          →
        </button>

      </div>
    </div>
  );
}
