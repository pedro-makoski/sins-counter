export function isPastCalendarDay(
  date: Date,
  referenceDate: Date = new Date(),
): boolean {
  const targetTimestamp = new Date(
    date.getFullYear(),
    date.getMonth(),
    date.getDate(),
  ).getTime();
  const referenceTimestamp = new Date(
    referenceDate.getFullYear(),
    referenceDate.getMonth(),
    referenceDate.getDate(),
  ).getTime();

  return targetTimestamp < referenceTimestamp;
}
