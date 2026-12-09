import type { WeeklyRewardTier } from "@/utils/funcs/rewards/rewardConstants";

export interface RewardTierStyle {
  label: string;
  badgeClassName: string;
  iconContainerClassName: string;
}

const TIER_STYLES: Record<WeeklyRewardTier, RewardTierStyle> = {
  bronze: {
    label: "Bronze",
    badgeClassName:
      "border-amber-600/30 bg-amber-500/10 text-amber-700 dark:text-amber-400",
    iconContainerClassName:
      "bg-amber-500/15 text-amber-700 dark:text-amber-400",
  },
  silver: {
    label: "Prata",
    badgeClassName:
      "border-slate-400/40 bg-slate-400/15 text-slate-700 dark:text-slate-300",
    iconContainerClassName:
      "bg-slate-400/15 text-slate-700 dark:text-slate-300",
  },
  gold: {
    label: "Ouro",
    badgeClassName:
      "border-yellow-500/40 bg-yellow-500/15 text-yellow-700 dark:text-yellow-400",
    iconContainerClassName:
      "bg-yellow-500/15 text-yellow-700 dark:text-yellow-400",
  },
  diamond: {
    label: "Diamante",
    badgeClassName:
      "border-sky-500/40 bg-sky-500/15 text-sky-700 dark:text-sky-400",
    iconContainerClassName: "bg-sky-500/15 text-sky-700 dark:text-sky-400",
  },
};

export function getRewardTierStyle(tier: WeeklyRewardTier): RewardTierStyle {
  return TIER_STYLES[tier];
}
