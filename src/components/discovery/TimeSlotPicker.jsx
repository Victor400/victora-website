import { formatSlotTime } from '../../utils/dateUtils';

export default function TimeSlotPicker({
  slotsForSelectedDate,
  selectedSlot,
  setSelectedSlot,
  isLoadingSlots,
  slotError,
}) {
  return (
    <div className="rounded-2xl border border-white/15 bg-white/5 p-5">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-sm font-semibold text-white">
            🕙 Available Time Slots
          </p>

          <p className="mt-1 text-xs text-slate-300">
            {isLoadingSlots
              ? 'Loading available appointments...'
              : `${slotsForSelectedDate.length} slot${
                  slotsForSelectedDate.length === 1 ? '' : 's'
                } available`}
          </p>
        </div>

        {selectedSlot && (
          <span className="rounded-full bg-cyan-400 px-3 py-1 text-xs font-bold text-slate-950">
            Selected
          </span>
        )}
      </div>

      <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-2">
        {isLoadingSlots &&
          Array.from({ length: 4 }).map((_, index) => (
            <div
              key={index}
              className="h-12 animate-pulse rounded-full border border-white/10 bg-white/10"
            />
          ))}

        {!isLoadingSlots &&
          !slotError &&
          slotsForSelectedDate.map((slot) => {
            const isSelected = selectedSlot === slot;

            return (
              <button
                key={slot}
                type="button"
                onClick={() => setSelectedSlot(slot)}
                className={`rounded-full border px-4 py-3 text-sm font-bold transition ${
                  isSelected
                    ? 'border-cyan-400 bg-cyan-500 text-white shadow-lg shadow-cyan-500/30'
                    : 'border-white/20 bg-white/10 text-white hover:border-cyan-300 hover:bg-cyan-400/20'
                }`}
              >
                {isSelected ? '✓ ' : ''}
                {formatSlotTime(slot)}
              </button>
            );
          })}

        {!isLoadingSlots && slotError && (
          <div className="rounded-xl border border-red-300/30 bg-red-500/10 p-5 text-center text-sm text-red-100 sm:col-span-2">
            {slotError}
          </div>
        )}

        {!isLoadingSlots && !slotError && slotsForSelectedDate.length === 0 && (
          <div className="rounded-2xl border border-dashed border-white/30 bg-white/5 p-6 text-center text-sm text-slate-300 sm:col-span-2">
            No available slots for this date. Please choose another working day.
          </div>
        )}
      </div>
    </div>
  );
}
