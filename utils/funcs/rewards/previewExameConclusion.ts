import { ExameDeConsciencia } from "@/utils/objects/ExameDeConsciencia";
import type { Sin } from "@/utils/objects/Sin";
import {
  evaluateRewardsProgress,
  type ExameRewardBreakdown,
} from "./evaluateRewardsProgress";

export function previewExameConclusion(
  targetExame: ExameDeConsciencia,
  allExames: ExameDeConsciencia[],
  sins: Sin[],
): ExameRewardBreakdown {
  const simulatedExames = allExames.map((exame) => {
    if (exame.getId() !== targetExame.getId()) {
      return exame;
    }

    return new ExameDeConsciencia(
      exame.getDia(),
      exame.getHistoricsId(),
      exame.getMotivationText(),
      exame.getId(),
      true,
      exame.getExpired(),
      exame.getXpEarned(),
    );
  });

  const summary = evaluateRewardsProgress(simulatedExames, sins);

  return (
    summary.exameBreakdownById[targetExame.getId()] ?? {
      exameId: targetExame.getId(),
      avoidedHardSins: [],
      dailyXp: 0,
      weeklyRewards: [],
      weeklyBonusXp: 0,
      totalXp: 0,
    }
  );
}
