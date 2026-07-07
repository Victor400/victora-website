import { useMemo, useState } from 'react';

import CalendarDay from './CalendarDay';
import CalendarHeader from './CalendarHeader';

function getMonthKey(date) {
  return `${date.getFullYear()}-${date.getMonth()}`;
}

export default function Calendar({
  availableSlots,
  selectedDate,
  onSelectDate,
}) {
  const availableDates = useMemo(() => {
    return Array.from(
      new Set(availableSlots.map((slot) => slot.split('T')[0])),
    );
  }, [availableSlots]);

  const availableMonthKeys = useMemo(() => {
    return Array.from(
      new Set(
        availableDates.map((dateValue) => {
          const date = new Date(`${dateValue}T00:00:00`);
          return getMonthKey(date);
        }),
      ),
    );
  }, [availableDates]);

  const initialMonth = selectedDate
    ? new Date(`${selectedDate}T00:00:00`)
    : availableDates.length > 0
      ? new Date(`${availableDates[0]}T00:00:00`)
      : new Date();

  const [visibleMonth, setVisibleMonth] = useState(initialMonth);

  const year = visibleMonth.getFullYear();
  const month = visibleMonth.getMonth();

  const visibleMonthKey = getMonthKey(visibleMonth);
  const currentMonthIndex = availableMonthKeys.indexOf(visibleMonthKey);

  const canGoPrevious = currentMonthIndex > 0;
  const canGoNext =
    currentMonthIndex >= 0 && currentMonthIndex < availableMonthKeys.length - 1;

  const availableDatesInMonth = availableDates.filter((dateValue) => {
    const date = new Date(`${dateValue}T00:00:00`);
    return date.getFullYear() === year && date.getMonth() === month;
  });

  const monthLabel = visibleMonth.toLocaleDateString('en-GB', {
    month: 'long',
    year: 'numeric',
  });

  const firstDayOfMonth = new Date(year, month, 1);
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const firstWeekday = firstDayOfMonth.getDay();
  const mondayBasedStartIndex = firstWeekday === 0 ? 6 : firstWeekday - 1;

  const blankDays = Array.from(
    { length: mondayBasedStartIndex },
    (_, index) => ({
      type: 'blank',
      id: `blank-${index}`,
    }),
  );

  const todayValue = new Date().toISOString().split('T')[0];

  const calendarDays = Array.from({ length: daysInMonth }, (_, index) => {
    const dayNumber = index + 1;
    const date = new Date(year, month, dayNumber);
    const dateValue = date.toISOString().split('T')[0];
    const weekday = date.getDay();

    return {
      type: 'day',
      day: dayNumber,
      dateValue,
      isWeekend: weekday === 0 || weekday === 6,
      isAvailable: availableDates.includes(dateValue),
      isSelected: selectedDate === dateValue,
      isToday: todayValue === dateValue,
    };
  });

  const days = [...blankDays, ...calendarDays];

  function goToMonth(offset) {
    const nextIndex = currentMonthIndex + offset;
    const nextMonthKey = availableMonthKeys[nextIndex];

    if (!nextMonthKey) return;

    const [nextYear, nextMonth] = nextMonthKey.split('-').map(Number);
    setVisibleMonth(new Date(nextYear, nextMonth, 1));
  }

  return (
    <div className="rounded-2xl border border-white/15 bg-white/5 p-4 sm:p-5">
      <CalendarHeader
        monthLabel={monthLabel}
        availableDaysCount={availableDatesInMonth.length}
        canGoPrevious={canGoPrevious}
        canGoNext={canGoNext}
        onPrevious={() => goToMonth(-1)}
        onNext={() => goToMonth(1)}
      />

      <div className="mt-5 grid grid-cols-7 gap-1 text-center text-[10px] font-bold uppercase tracking-wide text-cyan-200 sm:gap-2 sm:text-xs">
        {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((day) => (
          <div key={day}>{day}</div>
        ))}
      </div>

      <div className="mt-3 grid grid-cols-7 gap-1 sm:gap-2">
        {days.map((day) => (
          <CalendarDay
            key={day.id || day.dateValue}
            day={day}
            onSelect={onSelectDate}
          />
        ))}
      </div>

      <p className="mt-5 text-xs leading-5 text-slate-300">
        Dates are aligned to the calendar week. Only working days with available
        slots can be selected.
      </p>
    </div>
  );
}
