/**
 * Returns today's date in YYYY-MM-DD format.
 */
export function getToday(): string {
  const now = new Date();
  return formatDate(now);
}

/**
 * Returns the date N days ago in YYYY-MM-DD format.
 */
export function getDaysAgo(days: number): string {
  const date = new Date();
  date.setDate(date.getDate() - days);
  return formatDate(date);
}

/**
 * Checks if a given date string (YYYY-MM-DD) is within the past N days (inclusive of today).
 */
export function isWithinDays(dateStr: string, days: number): boolean {
  const target = new Date(dateStr + 'T00:00:00');
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const cutoff = new Date(today);
  cutoff.setDate(cutoff.getDate() - days);

  return target >= cutoff && target <= today;
}

function formatDate(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}
