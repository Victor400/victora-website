import Calendar from '../ui/Calendar';

export default function BookingCalendar({
  availableSlots,
  selectedDate,
  setSelectedDate,
  setSelectedSlot,
}) {
  function handleSelectDate(dateValue) {
    setSelectedDate(dateValue);
    setSelectedSlot('');
  }

  return (
    <Calendar
      availableSlots={availableSlots}
      selectedDate={selectedDate}
      onSelectDate={handleSelectDate}
    />
  );
}
