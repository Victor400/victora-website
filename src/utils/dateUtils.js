export function formatDateForInput(date) {
  return date.toISOString().split('T')[0];
}

export function isWeekend(dateValue) {
  const day = new Date(`${dateValue}T00:00:00`).getDay();
  return day === 0 || day === 6;
}

export function getNextWorkingDay(dateValue) {
  const date = new Date(`${dateValue}T00:00:00`);

  while (date.getDay() === 0 || date.getDay() === 6) {
    date.setDate(date.getDate() + 1);
  }

  return formatDateForInput(date);
}

export function formatSlotTime(slot) {
  return new Date(slot).toLocaleTimeString('en-GB', {
    hour: '2-digit',
    minute: '2-digit',
  });
}
