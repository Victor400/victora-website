/**
 * Format a date/time using the CRM's en-GB display convention.
 * Returns a fallback message when the value is missing or invalid.
 */
export function formatDateTime(
  value: string | Date | null | undefined,
): string {
  if (value === null || value === undefined || value === '') {
    return 'Date unavailable';
  }

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return 'Date unavailable';
  }

  return new Intl.DateTimeFormat('en-GB', {
    dateStyle: 'medium',
    timeStyle: 'short',
  }).format(date);
}

/**
 * Returns a date-only value in YYYY-MM-DD format
 * for API fields that expect a calendar date.
 */
export function dateDaysFromNow(daysAhead: number): string {
  const date = new Date();
  date.setDate(date.getDate() + daysAhead);

  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');

  return `${year}-${month}-${day}`;
}

/**
 * Returns an ISO timestamp offset from the current time.
 */
export function isoDateTimeFromNow(daysAhead: number): string {
  const date = new Date();
  date.setDate(date.getDate() + daysAhead);

  return date.toISOString();
}

/**
 * Checks whether a value is a non-empty, parseable date string.
 */
export function isValidDateString(value: unknown): boolean {
  return (
    typeof value === 'string' &&
    value.trim().length > 0 &&
    !Number.isNaN(Date.parse(value))
  );
}
