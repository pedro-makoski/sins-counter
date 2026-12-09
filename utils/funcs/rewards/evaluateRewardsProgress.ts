import { collectExameSinRecords } from "@/utils/funcs/exames/collectExameSinRecords";
import { isPastCalendarDay } from "@/utils/funcs/exames/isPastCalendarDay";
import type { ExameDeConsciencia } from "@/utils/objects/ExameDeConsciencia";
import type { Sin } from "@/utils/objects/Sin";
import { WeeklyReward } from "@/utils/objects/WeeklyReward";
import { calculateSinCleanDaysAtDate } from "./calculateSinCleanDaysAtDate";
import { resolveWeeklyRewardMetadata } from "./resolveWeeklyRewardMetadata";
import {
  DAYS_PER_WEEK,
  MILLISECONDS_PER_DAY,
  WEEKLY_REWARD_BONUS_XP,
  XP_PER_AVOIDED_HARD_SIN,
} from "./rewardConstants";

export interface AvoidedHardSinAward {
  sinId: string;
  sinName: string;
  xp: number;
  cleanDays: number;
}

export interface ExameRewardBreakdown {
  exameId: string;
  avoidedHardSins: AvoidedHardSinAward[];
  dailyXp: number;
  weeklyRewards: WeeklyReward[];
  weeklyBonusXp: number;
  totalXp: number;
}

export interface SinNextWeeklyMilestone {
  sinId: string;
  sinName: string;
  currentCleanDays: number;
  nextWeekNumber: number;
  daysUntilNextReward: number;
  progressPercent: number;
  earnedRewardsCount: number;
}

export interface RewardsProgressSummary {
  totalXp: number;
  concludedExamesCount: number;
  allRewards: WeeklyReward[];
  exameBreakdownById: Record<string, ExameRewardBreakdown>;
  nextMilestonesBySinId: Record<string, SinNextWeeklyMilestone>;
}

function toLocalDayTimestamp(date: Date): number {
  return new Date(
    date.getFullYear(),
    date.getMonth(),
    date.getDate(),
  ).getTime();
}

function resolveMilestoneUnlockDate(
  streakCycleKey: string,
  firstExameDate: Date,
  weekNumber: number,
  referenceDate: Date,
): Date {
  const referenceTimestamp = toLocalDayTimestamp(referenceDate);

  if (streakCycleKey === "initial") {
    const startTimestamp = toLocalDayTimestamp(firstExameDate);
    const unlockedTimestamp =
      startTimestamp + (weekNumber * DAYS_PER_WEEK - 1) * MILLISECONDS_PER_DAY;
    return new Date(Math.min(unlockedTimestamp, referenceTimestamp));
  }

  const lastOccurrenceTimestamp = Number(streakCycleKey);
  const unlockedTimestamp =
    lastOccurrenceTimestamp + weekNumber * DAYS_PER_WEEK * MILLISECONDS_PER_DAY;
  return new Date(Math.min(unlockedTimestamp, referenceTimestamp));
}

function hasAnyOccurrence(sin: Sin): boolean {
  return sin.getHistoric().some((entry) => entry.getQuantTimes() > 0);
}

function buildNextMilestones(
  hardSins: Sin[],
  sortedEligibleExames: ExameDeConsciencia[],
  allRewards: WeeklyReward[],
  referenceDate: Date,
): Record<string, SinNextWeeklyMilestone> {
  const milestones: Record<string, SinNextWeeklyMilestone> = {};
  const firstExameDate =
    sortedEligibleExames.length > 0
      ? sortedEligibleExames[0].getDia()
      : referenceDate;

  for (const sin of hardSins) {
    const sinId = sin.getId();
    const earnedRewardsCount = allRewards.filter(
      (reward) => reward.getSinId() === sinId,
    ).length;

    const canTrackStreak =
      sortedEligibleExames.length > 0 || hasAnyOccurrence(sin);
    const currentCleanDays = canTrackStreak
      ? calculateSinCleanDaysAtDate(sin, referenceDate, firstExameDate)
          .cleanDays
      : 0;

    const completedWeeks = Math.floor(currentCleanDays / DAYS_PER_WEEK);
    const nextWeekNumber = completedWeeks + 1;
    const daysIntoCurrentWeek = currentCleanDays % DAYS_PER_WEEK;
    const daysUntilNextReward = DAYS_PER_WEEK - daysIntoCurrentWeek;
    const progressPercent = Math.round(
      (daysIntoCurrentWeek / DAYS_PER_WEEK) * 100,
    );

    milestones[sinId] = {
      sinId,
      sinName: sin.getName(),
      currentCleanDays,
      nextWeekNumber,
      daysUntilNextReward,
      progressPercent,
      earnedRewardsCount,
    };
  }

  return milestones;
}

export function evaluateRewardsProgress(
  exames: ExameDeConsciencia[],
  sins: Sin[],
  referenceDate: Date = new Date(),
): RewardsProgressSummary {
  const hardSins = sins.filter((sin) => sin.getIsHardToResolve());
  const sortedEligibleExames = exames
    .filter(
      (exame) =>
        exame.getConcluded() ||
        isPastCalendarDay(exame.getDia(), referenceDate),
    )
    .sort(
      (first, second) => first.getDia().getTime() - second.getDia().getTime(),
    );

  const unlockedRewardKeys = new Set<string>();
  const allRewards: WeeklyReward[] = [];
  const exameBreakdownById: Record<string, ExameRewardBreakdown> = {};
  let totalXp = 0;

  const firstExameDate =
    sortedEligibleExames.length > 0
      ? sortedEligibleExames[0].getDia()
      : referenceDate;

  for (const exame of sortedEligibleExames) {
    const exameRecords = collectExameSinRecords(exame.getId(), sins);
    const committedSinIds = new Set(
      exameRecords
        .filter((record) => record.historic.getQuantTimes() > 0)
        .map((record) => record.sin.getId()),
    );

    const avoidedHardSins: AvoidedHardSinAward[] = [];
    const weeklyRewardsForExame: WeeklyReward[] = [];

    for (const hardSin of hardSins) {
      if (committedSinIds.has(hardSin.getId())) {
        continue;
      }

      const { cleanDays, streakCycleKey } = calculateSinCleanDaysAtDate(
        hardSin,
        exame.getDia(),
        firstExameDate,
      );

      avoidedHardSins.push({
        sinId: hardSin.getId(),
        sinName: hardSin.getName(),
        xp: XP_PER_AVOIDED_HARD_SIN,
        cleanDays,
      });

      const completedWeeks = Math.floor(cleanDays / DAYS_PER_WEEK);

      for (let weekNumber = 1; weekNumber <= completedWeeks; weekNumber += 1) {
        const rewardKey = `${hardSin.getId()}-${streakCycleKey}-${weekNumber}`;

        if (unlockedRewardKeys.has(rewardKey)) {
          continue;
        }

        unlockedRewardKeys.add(rewardKey);
        const metadata = resolveWeeklyRewardMetadata(weekNumber);
        const reward = new WeeklyReward(
          rewardKey,
          hardSin.getId(),
          hardSin.getName(),
          weekNumber,
          weekNumber * DAYS_PER_WEEK,
          metadata.title,
          metadata.tier,
          WEEKLY_REWARD_BONUS_XP,
          exame.getDia(),
        );

        weeklyRewardsForExame.push(reward);
        allRewards.push(reward);
      }
    }

    const dailyXp = avoidedHardSins.length * XP_PER_AVOIDED_HARD_SIN;
    const weeklyBonusXp = weeklyRewardsForExame.length * WEEKLY_REWARD_BONUS_XP;
    const exameTotalXp = dailyXp + weeklyBonusXp;

    totalXp += exameTotalXp;

    exameBreakdownById[exame.getId()] = {
      exameId: exame.getId(),
      avoidedHardSins,
      dailyXp,
      weeklyRewards: weeklyRewardsForExame,
      weeklyBonusXp,
      totalXp: exameTotalXp,
    };
  }

  for (const hardSin of hardSins) {
    const canTrackStreak =
      sortedEligibleExames.length > 0 || hasAnyOccurrence(hardSin);

    if (!canTrackStreak) {
      continue;
    }

    const { cleanDays, streakCycleKey } = calculateSinCleanDaysAtDate(
      hardSin,
      referenceDate,
      firstExameDate,
    );
    const completedWeeks = Math.floor(cleanDays / DAYS_PER_WEEK);

    for (let weekNumber = 1; weekNumber <= completedWeeks; weekNumber += 1) {
      const rewardKey = `${hardSin.getId()}-${streakCycleKey}-${weekNumber}`;

      if (unlockedRewardKeys.has(rewardKey)) {
        continue;
      }

      unlockedRewardKeys.add(rewardKey);
      const metadata = resolveWeeklyRewardMetadata(weekNumber);
      const unlockedAt = resolveMilestoneUnlockDate(
        streakCycleKey,
        firstExameDate,
        weekNumber,
        referenceDate,
      );
      const reward = new WeeklyReward(
        rewardKey,
        hardSin.getId(),
        hardSin.getName(),
        weekNumber,
        weekNumber * DAYS_PER_WEEK,
        metadata.title,
        metadata.tier,
        WEEKLY_REWARD_BONUS_XP,
        unlockedAt,
      );

      allRewards.push(reward);
      totalXp += WEEKLY_REWARD_BONUS_XP;
    }
  }

  const orderedRewards = [...allRewards].sort(
    (first, second) =>
      second.getUnlockedAt().getTime() - first.getUnlockedAt().getTime() ||
      second.getWeekNumber() - first.getWeekNumber(),
  );

  const nextMilestonesBySinId = buildNextMilestones(
    hardSins,
    sortedEligibleExames,
    orderedRewards,
    referenceDate,
  );

  return {
    totalXp,
    concludedExamesCount: sortedEligibleExames.length,
    allRewards: orderedRewards,
    exameBreakdownById,
    nextMilestonesBySinId,
  };
}
