import type { Sin } from "@/utils/objects/Sin";
import { calculateSinStreak } from "./calculateSinStreak";

export interface HardSinStreakComparisonItem {
  sinId: string;
  sinName: string;
  currentStreakDays: number;
  bestStreakDays: number;
  hasOccurrences: boolean;
  progressPercent: number;
  isAtRecord: boolean;
}

export function buildHardSinsStreakComparison(
  sins: Sin[],
  referenceDate: Date = new Date(),
): HardSinStreakComparisonItem[] {
  return sins
    .filter((sin) => sin.getIsHardToResolve())
    .map((sin) => {
      const streak = calculateSinStreak(sin, referenceDate);
      const progressPercent =
        streak.bestStreakDays > 0
          ? Math.min(
              100,
              Math.round(
                (streak.currentStreakDays / streak.bestStreakDays) * 100,
              ),
            )
          : 0;
      const isAtRecord =
        streak.hasOccurrences &&
        streak.bestStreakDays > 0 &&
        streak.currentStreakDays >= streak.bestStreakDays;

      return {
        sinId: sin.getId(),
        sinName: sin.getName(),
        currentStreakDays: streak.currentStreakDays,
        bestStreakDays: streak.bestStreakDays,
        hasOccurrences: streak.hasOccurrences,
        progressPercent,
        isAtRecord,
      };
    })
    .sort((first, second) => {
      if (second.bestStreakDays !== first.bestStreakDays) {
        return second.bestStreakDays - first.bestStreakDays;
      }
      if (second.currentStreakDays !== first.currentStreakDays) {
        return second.currentStreakDays - first.currentStreakDays;
      }
      return first.sinName.localeCompare(second.sinName, "pt-BR");
    });
}
