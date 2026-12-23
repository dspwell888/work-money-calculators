/** Date defaults that follow the visitor's calendar. All values are YYYY-MM-DD. */

export function isoDate(d: Date): string {
  const month = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${d.getFullYear()}-${month}-${day}`;
}

/** `count` consecutive days of the Sunday-start week holding `today`, from `offset`. */
export function currentWeekDays(
  today: Date,
  offset: number,
  count: number,
): string[] {
  return Array.from({ length: count }, (_, i) =>
    isoDate(
      new Date(
        today.getFullYear(),
        today.getMonth(),
        today.getDate() - today.getDay() + offset + i,
      ),
    ),
  );
}

export function currentYearSpan(today: Date): { start: string; end: string } {
  const year = today.getFullYear();
  return { start: `${year}-01-01`, end: `${year}-12-31` };
}
