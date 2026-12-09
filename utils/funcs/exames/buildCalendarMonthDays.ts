import { isSameCalendarDay } from "./isSameCalendarDay";

export interface CalendarDayCell {
  key: string;
  date: Date;
  dayNumber: number;
  isCurrentMonth: boolean;
  isToday: boolean;
  isFuture: boolean;
}

function toMidnightTimestamp(date: Date): number {
  return new Date(
    date.getFullYear(),
    date.getMonth(),
    date.getDate(),
  ).getTime();
}

export function buildCalendarMonthDays(
  year: number,
  monthIndex: number,
  referenceDate: Date = new Date(),
): CalendarDayCell[] {
  const firstDayOfMonth = new Date(year, monthIndex, 1);
  const startWeekday = firstDayOfMonth.getDay();
  const daysInMonth = new Date(year, monthIndex + 1, 0).getDate();
  const totalCells = Math.ceil((startWeekday + daysInMonth) / 7) * 7;
  const todayMidnight = toMidnightTimestamp(referenceDate);

  const cells: CalendarDayCell[] = [];

  for (let cellIndex = 0; cellIndex < totalCells; cellIndex += 1) {
    const dayOffset = cellIndex - startWeekday + 1;
    const cellDate = new Date(year, monthIndex, dayOffset, 12, 0, 0, 0);
    const cellMidnight = toMidnightTimestamp(cellDate);

    cells.push({
      key: `${cellDate.getFullYear()}-${cellDate.getMonth()}-${cellDate.getDate()}`,
      date: cellDate,
      dayNumber: cellDate.getDate(),
      isCurrentMonth: cellDate.getMonth() === monthIndex,
      isToday: isSameCalendarDay(cellDate, referenceDate),
      isFuture: cellMidnight > todayMidnight,
    });
  }

  return cells;
}
