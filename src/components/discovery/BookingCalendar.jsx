import { getNextWorkingDay, isWeekend } from '../../utils/dateUtils';

export default function BookingCalendar({
  today,
  selectedDate,
  setSelectedDate,
  setSelectedSlot,
  dateWarning,
  setDateWarning,
}) {
  return (
    <div className="rounded-2xl border border-white/15 bg-white/5 p-5">
      <label
        htmlFor="booking-date"
        className="text-sm font-semibold text-white"
      >
        🗓 Select date
      </label>

      <input
        id="booking-date"
        type="date"
        min={today}
        value={selectedDate}
        onChange={(event) => {
          const selectedValue = event.target.value;

          if (isWeekend(selectedValue)) {
            const nextWorkingDay = getNextWorkingDay(selectedValue);

            setSelectedDate(nextWorkingDay);
            setSelectedSlot('');
            setDateWarning(
              'Weekends are not available. We have moved the booking date to the next working day.',
            );

            return;
          }

          setSelectedDate(selectedValue);
          setSelectedSlot('');
          setDateWarning('');
        }}
        className="mt-4 w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm font-semibold text-slate-900 outline-none transition focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20"
      />

      <p className="mt-4 text-xs leading-5 text-slate-300">
        Slots are loaded from the booking system. Weekends are excluded.
      </p>

      {dateWarning && (
        <p className="mt-3 rounded-xl border border-amber-300/30 bg-amber-400/10 px-4 py-3 text-xs leading-5 text-amber-100">
          {dateWarning}
        </p>
      )}
    </div>
  );
}
