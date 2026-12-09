import type { Sin } from "@/utils/objects/Sin";

export interface SinStreakSummary {
  currentStreakDays: number;
  bestStreakDays: number;
  lastOccurrenceDate: Date | null;
  hasOccurrences: boolean;
}

const MILLISECONDS_PER_DAY = 86_400_000;

function toLocalDayTimestamp(date: Date): number {
  return new Date(
    date.getFullYear(),
    date.getMonth(),
    date.getDate(),
  ).getTime();
}

function differenceInCalendarDays(
  laterTimestamp: number,
  earlierTimestamp: number,
): number {
  return Math.max(
    0,
    Math.round((laterTimestamp - earlierTimestamp) / MILLISECONDS_PER_DAY),
  );
}

export function calculateSinStreak(
  sin: Sin,
  referenceDate: Date = new Date(),
): SinStreakSummary {
  const occurrenceDates = sin
    .getHistoric()
    .filter((entry) => entry.getQuantTimes() > 0)
    .map((entry) => entry.getDateTime())
    .filter((date) => !Number.isNaN(date.getTime()));

  if (occurrenceDates.length === 0) {
    return {
      currentStreakDays: 0,
      bestStreakDays: 0,
      lastOccurrenceDate: null,
      hasOccurrences: false,
    };
  }

  const sortedDates = [...occurrenceDates].sort(
    (first, second) => first.getTime() - second.getTime(),
  );
  const lastOccurrenceDate = sortedDates[sortedDates.length - 1];

  const uniqueDayTimestamps = Array.from(
    new Set(sortedDates.map(toLocalDayTimestamp)),
  );

  const todayTimestamp = toLocalDayTimestamp(referenceDate);
  const lastDayTimestamp = uniqueDayTimestamps[uniqueDayTimestamps.length - 1];
  const currentStreakDays = differenceInCalendarDays(
    todayTimestamp,
    lastDayTimestamp,
  );

  let bestStreakDays = currentStreakDays;

  for (let index = 1; index < uniqueDayTimestamps.length; index += 1) {
    const gapBetweenDays = differenceInCalendarDays(
      uniqueDayTimestamps[index],
      uniqueDayTimestamps[index - 1],
    );
    const cleanDaysBetween = Math.max(0, gapBetweenDays - 1);
    if (cleanDaysBetween > bestStreakDays) {
      bestStreakDays = cleanDaysBetween;
    }
  }

  return {
    currentStreakDays,
    bestStreakDays,
    lastOccurrenceDate,
    hasOccurrences: true,
  };
}
