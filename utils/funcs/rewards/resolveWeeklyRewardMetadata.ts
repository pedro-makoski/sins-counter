import type { WeeklyRewardTier } from "./rewardConstants";

export interface WeeklyRewardMetadata {
  title: string;
  tier: WeeklyRewardTier;
}

export function resolveWeeklyRewardMetadata(
  weekNumber: number,
): WeeklyRewardMetadata {
  if (weekNumber === 1) {
    return {
      title: "Marco da Perseverança",
      tier: "bronze",
    };
  }

  if (weekNumber === 2) {
    return {
      title: "Escudo da Constância",
      tier: "silver",
    };
  }

  if (weekNumber === 3) {
    return {
      title: "Força Interior",
      tier: "gold",
    };
  }

  if (weekNumber === 4) {
    return {
      title: "Vitória do Mês",
      tier: "diamond",
    };
  }

  return {
    title: `Mestre da Virtude • Semana ${weekNumber}`,
    tier: "diamond",
  };
}
