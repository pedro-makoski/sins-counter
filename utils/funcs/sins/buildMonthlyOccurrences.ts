import type { Sin } from "@/utils/objects/Sin";
import {
  buildRecentMonthPeriods,
  type CalendarMonthPeriod,
} from "./buildRecentMonthPeriods";

export interface MonthlyOccurrencePoint {
  key: string;
  monthShortLabel: string;
  monthFullLabel: string;
  year: number;
  occurrences: number;
  records: number;
}

function capitalizeWord(value: string): string {
  if (!value) {
    return value;
  }

  return value.charAt(0).toUpperCase() + value.slice(1);
}

function buildMonthKey(year: number, monthIndex: number): string {
  return `${year}-${String(monthIndex + 1).padStart(2, "0")}`;
}

function createMonthlyOccurrencePoint(
  period: CalendarMonthPeriod,
  shortFormatter: Intl.DateTimeFormat,
  fullFormatter: Intl.DateTimeFormat,
): MonthlyOccurrencePoint {
  const monthDate = new Date(period.year, period.monthIndex, 1);
  const rawShort = shortFormatter.format(monthDate).replace(".", "");
  const rawFull = fullFormatter.format(monthDate);

  return {
    key: buildMonthKey(period.year, period.monthIndex),
    monthShortLabel: capitalizeWord(rawShort),
    monthFullLabel: capitalizeWord(rawFull),
    year: period.year,
    occurrences: 0,
    records: 0,
  };
}

export function buildMonthlyOccurrences(
  sin: Sin,
  monthsCount = 12,
  referenceDate: Date = new Date(),
): MonthlyOccurrencePoint[] {
  const shortFormatter = new Intl.DateTimeFormat("pt-BR", { month: "short" });
  const fullFormatter = new Intl.DateTimeFormat("pt-BR", {
    month: "long",
    year: "numeric",
  });

  const periods = buildRecentMonthPeriods(referenceDate, monthsCount);
  const points: MonthlyOccurrencePoint[] = [];
  const pointsByKey = new Map<string, MonthlyOccurrencePoint>();

  for (const period of periods) {
    const point = createMonthlyOccurrencePoint(
      period,
      shortFormatter,
      fullFormatter,
    );
    points.push(point);
    pointsByKey.set(point.key, point);
  }

  for (const entry of sin.getHistoric()) {
    const entryDate = entry.getDateTime();
    if (Number.isNaN(entryDate.getTime())) {
      continue;
    }

    const key = buildMonthKey(entryDate.getFullYear(), entryDate.getMonth());
    const targetPoint = pointsByKey.get(key);

    if (targetPoint) {
      targetPoint.occurrences += entry.getQuantTimes();
      targetPoint.records += 1;
    }
  }

  return points;
}
