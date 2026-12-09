import Link from "next/link";
import { motion } from "motion/react";
import { Calendar, ChevronRight, Sparkles, Trophy } from "lucide-react";
import { cn } from "cn";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { MENU_EASE, MENU_SPRING } from "@/components/menu/menuMotion";
import type { SinNextWeeklyMilestone } from "@/utils/funcs/rewards/evaluateRewardsProgress";
import type { WeeklyReward } from "@/utils/objects/WeeklyReward";
import { getRewardTierStyle } from "./rewardTierStyles";

interface WeeklyRewardsCardProps {
  rewards: WeeklyReward[];
  milestones: SinNextWeeklyMilestone[];
}

function formatRewardDate(date: Date): string {
  return new Intl.DateTimeFormat("pt-BR", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(date);
}

export function WeeklyRewardsCard({
  rewards,
  milestones,
}: WeeklyRewardsCardProps) {
  return (
    <Card className="border-border/70 bg-card/90">
      <CardHeader className="gap-2">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="flex items-start gap-3">
            <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-amber-500/15 text-amber-600 dark:text-amber-400">
              <Trophy className="size-5" />
            </div>
            <div className="flex flex-col gap-1">
              <CardTitle className="text-lg sm:text-xl">
                Prêmios Semanais
              </CardTitle>
              <CardDescription>
                A cada 7 dias sem cometer um pecado difícil, você conquista um
                prêmio especial e bônus de XP.
              </CardDescription>
            </div>
          </div>

          <Badge variant="secondary" className="tabular-nums">
            {rewards.length} {rewards.length === 1 ? "prêmio" : "prêmios"}
          </Badge>
        </div>
      </CardHeader>

      <CardContent className="flex flex-col gap-5">
        {milestones.length > 0 ? (
          <div className="flex flex-col gap-3">
            <p className="text-xs font-semibold tracking-wide text-muted-foreground uppercase">
              Próximo prêmio por pecado difícil
            </p>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {milestones.map((milestone, index) => (
                <Link
                  key={milestone.sinId}
                  href={`/pecados/${encodeURIComponent(milestone.sinId)}`}
                  className="group flex flex-col gap-2.5 rounded-xl border border-border/70 bg-muted/15 p-3.5 transition-colors outline-none hover:border-primary/40 focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="truncate text-sm font-semibold text-foreground group-hover:text-primary">
                      {milestone.sinName}
                    </span>
                    <Badge variant="outline" className="shrink-0 text-[11px]">
                      Semana {milestone.nextWeekNumber}
                    </Badge>
                  </div>

                  <div className="h-2 w-full overflow-hidden rounded-full bg-muted">
                    <motion.div
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: 1 }}
                      transition={{
                        duration: 0.45,
                        delay: index * 0.05,
                        ease: MENU_EASE,
                      }}
                      style={{
                        width: `${milestone.progressPercent > 0 ? Math.max(6, milestone.progressPercent) : 0}%`,
                      }}
                      className="h-full origin-left rounded-full bg-amber-500"
                    />
                  </div>

                  <div className="flex items-center justify-between gap-2 text-xs text-muted-foreground">
                    <span>
                      {milestone.daysUntilNextReward === 1
                        ? "Falta 1 dia"
                        : `Faltam ${milestone.daysUntilNextReward} dias`}
                    </span>
                    <span className="inline-flex items-center gap-0.5 font-medium text-foreground">
                      {milestone.currentCleanDays}{" "}
                      {milestone.currentCleanDays === 1 ? "dia" : "dias"}
                      <ChevronRight className="size-3.5 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:text-primary" />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        ) : null}

        {milestones.length > 0 && rewards.length > 0 ? <Separator /> : null}

        {rewards.length === 0 ? (
          <div className="flex flex-col items-center gap-3 rounded-xl border border-dashed border-border/80 bg-muted/15 px-4 py-8 text-center">
            <div className="flex size-11 items-center justify-center rounded-2xl bg-amber-500/10 text-amber-600 dark:text-amber-400">
              <Trophy className="size-5" />
            </div>
            <div className="flex flex-col gap-1">
              <p className="text-sm font-medium text-foreground">
                Nenhum prêmio semanal desbloqueado ainda
              </p>
              <p className="max-w-md text-xs text-muted-foreground">
                Conclua seus exames de consciência diariamente e complete 7 dias
                sem cometer um pecado difícil para conquistar seu primeiro
                prêmio.
              </p>
            </div>
            <Link
              href="/exame"
              className={buttonVariants({ variant: "outline", size: "sm" })}
            >
              Ir para Exame de Consciência
            </Link>
          </div>
        ) : (
          <div className="flex flex-col gap-3">
            <p className="text-xs font-semibold tracking-wide text-muted-foreground uppercase">
              Conquistas desbloqueadas
            </p>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {rewards.map((reward) => {
                const tierStyle = getRewardTierStyle(reward.getTier());

                return (
                  <motion.div
                    key={reward.getId()}
                    layout
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={MENU_SPRING}
                    className="flex items-start gap-3 rounded-xl border border-border/70 bg-muted/20 p-3.5"
                  >
                    <div
                      className={cn(
                        "flex size-10 shrink-0 items-center justify-center rounded-xl",
                        tierStyle.iconContainerClassName,
                      )}
                    >
                      <Trophy className="size-5" />
                    </div>

                    <div className="flex min-w-0 flex-1 flex-col gap-1.5">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span className="truncate text-sm font-semibold text-foreground">
                          {reward.getTitle()}
                        </span>
                        <Badge
                          variant="outline"
                          className={cn(
                            "text-[11px]",
                            tierStyle.badgeClassName,
                          )}
                        >
                          {tierStyle.label}
                        </Badge>
                      </div>

                      <p className="truncate text-xs font-medium text-muted-foreground">
                        {reward.getSinName()} • Semana {reward.getWeekNumber()}{" "}
                        ({reward.getDaysClean()} dias)
                      </p>

                      <div className="flex flex-wrap items-center gap-3 text-[11px] text-muted-foreground">
                        <span className="inline-flex items-center gap-1 font-semibold text-primary">
                          <Sparkles className="size-3" />+{reward.getBonusXp()}{" "}
                          XP
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <Calendar className="size-3" />
                          {formatRewardDate(reward.getUnlockedAt())}
                        </span>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
