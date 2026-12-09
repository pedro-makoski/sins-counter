import { motion } from "motion/react";
import { Calendar, Sparkles, Trophy } from "lucide-react";
import { cn } from "cn";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { MENU_EASE } from "@/components/menu/menuMotion";
import type { SinNextWeeklyMilestone } from "@/utils/funcs/rewards/evaluateRewardsProgress";
import type { WeeklyReward } from "@/utils/objects/WeeklyReward";
import { getRewardTierStyle } from "./rewardTierStyles";

interface SinWeeklyRewardsCardProps {
  rewards: WeeklyReward[];
  milestone: SinNextWeeklyMilestone | undefined;
}

function formatDate(date: Date): string {
  return new Intl.DateTimeFormat("pt-BR", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(date);
}

export function SinWeeklyRewardsCard({
  rewards,
  milestone,
}: SinWeeklyRewardsCardProps) {
  return (
    <Card className="border-border/70 bg-card/90">
      <CardHeader className="gap-2">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="flex items-start gap-3">
            <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-amber-500/15 text-amber-600 dark:text-amber-400">
              <Trophy className="size-5" />
            </div>
            <div className="flex flex-col gap-1">
              <CardTitle className="text-lg">
                Prêmios Semanais deste Pecado
              </CardTitle>
              <CardDescription>
                Conquiste um novo prêmio a cada 7 dias sem cometer este pecado
                nos exames concluídos.
              </CardDescription>
            </div>
          </div>

          <Badge variant="secondary" className="tabular-nums">
            {rewards.length} {rewards.length === 1 ? "prêmio" : "prêmios"}
          </Badge>
        </div>
      </CardHeader>

      <CardContent className="flex flex-col gap-4">
        {milestone ? (
          <div className="flex flex-col gap-2 rounded-xl border border-border/70 bg-muted/20 p-3.5">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
              <span className="font-semibold text-foreground">
                Meta: Prêmio da Semana {milestone.nextWeekNumber}
              </span>
              <span className="text-muted-foreground">
                {milestone.daysUntilNextReward === 1
                  ? "Falta 1 dia"
                  : `Faltam ${milestone.daysUntilNextReward} dias`}
              </span>
            </div>

            <div className="h-2.5 w-full overflow-hidden rounded-full bg-muted">
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.45, ease: MENU_EASE }}
                style={{
                  width: `${milestone.progressPercent > 0 ? Math.max(6, milestone.progressPercent) : 0}%`,
                }}
                className="h-full origin-left rounded-full bg-amber-500"
              />
            </div>

            <span className="text-[11px] text-muted-foreground">
              Sequência atual em exames concluídos:{" "}
              <strong className="text-foreground">
                {milestone.currentCleanDays}{" "}
                {milestone.currentCleanDays === 1 ? "dia" : "dias"}
              </strong>
            </span>
          </div>
        ) : null}

        {rewards.length === 0 ? (
          <p className="text-sm text-muted-foreground">
            Ainda não há prêmios semanais conquistados para este pecado.
          </p>
        ) : (
          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            {rewards.map((reward) => {
              const tierStyle = getRewardTierStyle(reward.getTier());

              return (
                <div
                  key={reward.getId()}
                  className="flex items-start gap-3 rounded-xl border border-border/70 bg-muted/15 p-3"
                >
                  <div
                    className={cn(
                      "flex size-9 shrink-0 items-center justify-center rounded-lg",
                      tierStyle.iconContainerClassName,
                    )}
                  >
                    <Trophy className="size-4" />
                  </div>
                  <div className="flex min-w-0 flex-1 flex-col gap-1">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="truncate text-sm font-semibold text-foreground">
                        {reward.getTitle()}
                      </span>
                      <Badge
                        variant="outline"
                        className={cn("text-[10px]", tierStyle.badgeClassName)}
                      >
                        {tierStyle.label}
                      </Badge>
                    </div>
                    <div className="flex flex-wrap items-center gap-2.5 text-[11px] text-muted-foreground">
                      <span>Semana {reward.getWeekNumber()}</span>
                      <span className="inline-flex items-center gap-1 font-semibold text-primary">
                        <Sparkles className="size-3" />+{reward.getBonusXp()} XP
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Calendar className="size-3" />
                        {formatDate(reward.getUnlockedAt())}
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
