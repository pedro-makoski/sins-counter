import type { Sin } from "@/utils/objects/Sin";
import { MILLISECONDS_PER_DAY } from "./rewardConstants";

export interface SinCleanDaysSnapshot {
  cleanDays: number;
  streakCycleKey: string;
}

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

export function calculateSinCleanDaysAtDate(
  sin: Sin,
  exameDate: Date,
  firstExameDate: Date,
): SinCleanDaysSnapshot {
  const targetTimestamp = toLocalDayTimestamp(exameDate);
  const occurrenceTimestamps = sin
    .getHistoric()
    .filter((entry) => entry.getQuantTimes() > 0)
    .map((entry) => entry.getDateTime())
    .filter((date) => !Number.isNaN(date.getTime()))
    .map(toLocalDayTimestamp)
    .filter((timestamp) => timestamp <= targetTimestamp)
    .sort((first, second) => first - second);

  if (occurrenceTimestamps.length === 0) {
    const startTimestamp = Math.min(
      targetTimestamp,
      toLocalDayTimestamp(firstExameDate),
    );
    const cleanDays =
      differenceInCalendarDays(targetTimestamp, startTimestamp) + 1;

    return {
      cleanDays,
      streakCycleKey: "initial",
    };
  }

  const lastOccurrenceTimestamp =
    occurrenceTimestamps[occurrenceTimestamps.length - 1];

  if (lastOccurrenceTimestamp === targetTimestamp) {
    return {
      cleanDays: 0,
      streakCycleKey: String(lastOccurrenceTimestamp),
    };
  }

  const cleanDays = differenceInCalendarDays(
    targetTimestamp,
    lastOccurrenceTimestamp,
  );

  return {
    cleanDays,
    streakCycleKey: String(lastOccurrenceTimestamp),
  };
}
