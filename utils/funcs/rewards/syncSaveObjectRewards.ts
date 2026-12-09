import { isPastCalendarDay } from "@/utils/funcs/exames/isPastCalendarDay";
import type { SaveObject } from "@/utils/objects/SaveObject";
import {
  evaluateRewardsProgress,
  type RewardsProgressSummary,
} from "./evaluateRewardsProgress";

export function syncSaveObjectRewards(
  saveObject: SaveObject,
): RewardsProgressSummary {
  const exames = saveObject.getExamesDeConsciencia();
  const sins = saveObject.getSins();
  const now = new Date();

  for (const exame of exames) {
    if (!exame.getConcluded() && isPastCalendarDay(exame.getDia(), now)) {
      exame.setConcluded(true);
    }
  }

  const summary = evaluateRewardsProgress(exames, sins, now);

  for (const exame of exames) {
    if (exame.getConcluded()) {
      const breakdown = summary.exameBreakdownById[exame.getId()];
      exame.setXpEarned(breakdown ? breakdown.totalXp : 0);
    } else {
      exame.setXpEarned(0);
    }
  }

  saveObject.getMe().setXp(summary.totalXp);

  return summary;
}
