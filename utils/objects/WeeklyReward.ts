import type { WeeklyRewardTier } from "../funcs/rewards/rewardConstants";

export class WeeklyReward {
  constructor(
    private readonly id: string,
    private readonly sinId: string,
    private readonly sinName: string,
    private readonly weekNumber: number,
    private readonly daysClean: number,
    private readonly title: string,
    private readonly tier: WeeklyRewardTier,
    private readonly bonusXp: number,
    private readonly unlockedAt: Date,
  ) {}

  getId(): string {
    return this.id;
  }

  getSinId(): string {
    return this.sinId;
  }

  getSinName(): string {
    return this.sinName;
  }

  getWeekNumber(): number {
    return this.weekNumber;
  }

  getDaysClean(): number {
    return this.daysClean;
  }

  getTitle(): string {
    return this.title;
  }

  getTier(): WeeklyRewardTier {
    return this.tier;
  }

  getBonusXp(): number {
    return this.bonusXp;
  }

  getUnlockedAt(): Date {
    return this.unlockedAt;
  }
}
