export default function CalendarDay({ day, onSelect }) {
  if (day.type === 'blank') {
    return <div className="h-11 sm:h-12" />;
  }

  const disabled = day.isWeekend || !day.isAvailable;

  return (
    <button
      type="button"
      disabled={disabled}
      onClick={() => onSelect(day.dateValue)}
      title={
        day.isWeekend
          ? 'Weekend unavailable'
          : day.isAvailable
            ? 'Available'
            : 'No slots available'
      }
      className={`relative flex h-11 min-w-0 items-center justify-center rounded-2xl text-sm font-bold transition-all duration-200 sm:h-12 ${
        day.isSelected
          ? 'scale-105 bg-cyan-500 text-white shadow-lg shadow-cyan-500/40 ring-2 ring-cyan-300'
          : day.isToday
            ? 'border border-cyan-300/50 bg-white/10 text-white hover:scale-105 hover:bg-cyan-400/20'
            : day.isAvailable && !day.isWeekend
              ? 'border border-white/20 bg-white/10 text-white hover:scale-105 hover:border-cyan-300 hover:bg-cyan-400/20'
              : day.isWeekend
                ? 'cursor-not-allowed bg-transparent text-slate-600'
                : 'cursor-not-allowed bg-white/5 text-slate-600'
      }`}
    >
      {day.day}

      {day.isToday && !day.isSelected && (
        <span className="absolute bottom-1 h-1.5 w-1.5 rounded-full bg-cyan-300" />
      )}
    </button>
  );
}
