export default function CalendarHeader({
  monthLabel,
  availableDaysCount,
  canGoPrevious,
  canGoNext,
  onPrevious,
  onNext,
}) {
  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
      <div>
        <p className="text-sm font-semibold text-white">🗓 Select date</p>

        <div className="mt-2 flex items-center gap-2">
          <button
            type="button"
            disabled={!canGoPrevious}
            onClick={onPrevious}
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/10 text-sm font-bold text-white transition hover:bg-white/20 disabled:cursor-not-allowed disabled:opacity-30"
          >
            ←
          </button>

          <p className="min-w-0 text-sm font-bold text-white sm:min-w-[105px]">
            {monthLabel}
          </p>

          <button
            type="button"
            disabled={!canGoNext}
            onClick={onNext}
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/10 text-sm font-bold text-white transition hover:bg-white/20 disabled:cursor-not-allowed disabled:opacity-30"
          >
            →
          </button>
        </div>
      </div>

      <span className="w-fit rounded-full bg-cyan-400/20 px-3 py-1 text-xs font-semibold text-cyan-100">
        {availableDaysCount} days
      </span>
    </div>
  );
}
