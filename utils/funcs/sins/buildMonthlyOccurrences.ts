import type { Sin } from "@/utils/objects/Sin";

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

  const points: MonthlyOccurrencePoint[] = [];
  const pointsByKey = new Map<string, MonthlyOccurrencePoint>();

  for (let offset = monthsCount - 1; offset >= 0; offset -= 1) {
    const monthDate = new Date(
      referenceDate.getFullYear(),
      referenceDate.getMonth() - offset,
      1,
    );
    const key = buildMonthKey(monthDate.getFullYear(), monthDate.getMonth());
    const rawShort = shortFormatter.format(monthDate).replace(".", "");
    const rawFull = fullFormatter.format(monthDate);

    const point: MonthlyOccurrencePoint = {
      key,
      monthShortLabel: capitalizeWord(rawShort),
      monthFullLabel: capitalizeWord(rawFull),
      year: monthDate.getFullYear(),
      occurrences: 0,
      records: 0,
    };

    points.push(point);
    pointsByKey.set(key, point);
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
