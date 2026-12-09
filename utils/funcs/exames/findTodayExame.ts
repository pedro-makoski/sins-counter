import type { ExameDeConsciencia } from "@/utils/objects/ExameDeConsciencia";
import { isSameCalendarDay } from "./isSameCalendarDay";

export function findTodayExame(
  exames: ExameDeConsciencia[],
  referenceDate: Date = new Date(),
): ExameDeConsciencia | undefined {
  return exames.find((exame) =>
    isSameCalendarDay(exame.getDia(), referenceDate),
  );
}
