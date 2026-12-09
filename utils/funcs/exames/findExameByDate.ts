import type { ExameDeConsciencia } from "@/utils/objects/ExameDeConsciencia";
import { isSameCalendarDay } from "./isSameCalendarDay";

export function findExameByDate(
  exames: ExameDeConsciencia[],
  targetDate: Date,
): ExameDeConsciencia | undefined {
  return exames.find((exame) => isSameCalendarDay(exame.getDia(), targetDate));
}
