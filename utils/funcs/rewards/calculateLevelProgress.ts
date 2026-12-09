import { XP_PER_LEVEL } from "./rewardConstants";

export interface LevelProgress {
  level: number;
  totalXp: number;
  currentLevelXp: number;
  nextLevelXp: number;
  remainingXp: number;
  progressPercent: number;
}

export function calculateLevelProgress(totalXp: number): LevelProgress {
  const safeXp = Math.max(0, Math.floor(totalXp));
  const level = Math.floor(safeXp / XP_PER_LEVEL) + 1;
  const currentLevelXp = safeXp % XP_PER_LEVEL;
  const remainingXp = XP_PER_LEVEL - currentLevelXp;
  const progressPercent = Math.min(
    100,
    Math.round((currentLevelXp / XP_PER_LEVEL) * 100),
  );

  return {
    level,
    totalXp: safeXp,
    currentLevelXp,
    nextLevelXp: XP_PER_LEVEL,
    remainingXp,
    progressPercent,
  };
}
