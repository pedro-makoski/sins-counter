import { motion } from "motion/react";
import { CheckCircle2, ShieldCheck, Sparkles, Trophy } from "lucide-react";
import { cn } from "cn";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { MENU_SPRING } from "@/components/menu/menuMotion";
import { getRewardTierStyle } from "@/components/rewards/rewardTierStyles";
import type { ExameRewardBreakdown } from "@/utils/funcs/rewards/evaluateRewardsProgress";
import { XP_PER_AVOIDED_HARD_SIN } from "@/utils/funcs/rewards/rewardConstants";

interface ExameConclusionCardProps {
  isConcluded: boolean;
  totalHardSinsCount: number;
  breakdown: ExameRewardBreakdown;
  onConcludeExame: () => void;
}

export function ExameConclusionCard({
  isConcluded,
  totalHardSinsCount,
  breakdown,
  onConcludeExame,
}: ExameConclusionCardProps) {
  const avoidedCount = breakdown.avoidedHardSins.length;
  const weeklyRewardsCount = breakdown.weeklyRewards.length;

  return (
    <Card
      className={cn(
        "border-border/70 bg-card/90",
        isConcluded && "border-primary/40 bg-primary/5",
      )}
    >
      <CardHeader className="gap-3">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
          <div className="flex items-start gap-3">
            <div
              className={cn(
                "flex size-10 shrink-0 items-center justify-center rounded-xl",
                isConcluded
                  ? "bg-primary text-primary-foreground"
                  : "bg-primary/10 text-primary",
              )}
            >
              {isConcluded ? (
                <CheckCircle2 className="size-5" />
              ) : (
                <Sparkles className="size-5" />
              )}
            </div>

            <div className="flex flex-col gap-1">
              <div className="flex flex-wrap items-center gap-2">
                <CardTitle className="text-lg">
                  {isConcluded
                    ? "Exame do dia concluído"
                    : "Concluir exame de consciência"}
                </CardTitle>
                <Badge
                  variant={isConcluded ? "default" : "secondary"}
                  className="gap-1 tabular-nums"
                >
                  <Sparkles className="size-3" />+{breakdown.totalXp} XP
                </Badge>
              </div>
              <CardDescription>
                {isConcluded
                  ? "Sua pontuação de XP e prêmios semanais deste exame já foram contabilizados."
                  : totalHardSinsCount === 0
                    ? "Ao concluir o exame, o dia fica registrado. Marque pecados como difíceis para acumular XP e prêmios semanais."
                    : `Você evitou ${avoidedCount} de ${totalHardSinsCount} ${totalHardSinsCount === 1 ? "pecado difícil" : "pecados difíceis"} (+${XP_PER_AVOIDED_HARD_SIN} XP cada).`}
              </CardDescription>
            </div>
          </div>

          {!isConcluded ? (
            <motion.div
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              transition={MENU_SPRING}
              className="w-full sm:w-auto"
            >
              <Button
                type="button"
                size="lg"
                onClick={onConcludeExame}
                className="w-full sm:w-auto"
              >
                <CheckCircle2 className="size-4" />
                Concluir exame do dia
              </Button>
            </motion.div>
          ) : null}
        </div>
      </CardHeader>

      {avoidedCount > 0 || weeklyRewardsCount > 0 ? (
        <CardContent className="flex flex-col gap-4">
          {avoidedCount > 0 ? (
            <div className="flex flex-col gap-2">
              <span className="text-xs font-semibold tracking-wide text-muted-foreground uppercase">
                Pecados difíceis vencidos no dia ({avoidedCount})
              </span>
              <div className="flex flex-wrap gap-2">
                {breakdown.avoidedHardSins.map((item) => (
                  <Badge
                    key={item.sinId}
                    variant="outline"
                    className="gap-1.5 border-primary/30 bg-background/80 px-2.5 py-1 text-xs"
                  >
                    <ShieldCheck className="size-3.5 text-primary" />
                    <span>{item.sinName}</span>
                    <span className="font-semibold text-primary">
                      +{item.xp} XP
                    </span>
                  </Badge>
                ))}
              </div>
            </div>
          ) : null}

          {weeklyRewardsCount > 0 ? (
            <div className="flex flex-col gap-2">
              <span className="text-xs font-semibold tracking-wide text-muted-foreground uppercase">
                {isConcluded
                  ? "Prêmios semanais desbloqueados neste exame"
                  : "Prêmios semanais prontos para desbloquear"}
              </span>
              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {breakdown.weeklyRewards.map((reward) => {
                  const tierStyle = getRewardTierStyle(reward.getTier());

                  return (
                    <div
                      key={reward.getId()}
                      className="flex items-center gap-3 rounded-xl border border-amber-500/30 bg-amber-500/5 p-3"
                    >
                      <div
                        className={cn(
                          "flex size-9 shrink-0 items-center justify-center rounded-lg",
                          tierStyle.iconContainerClassName,
                        )}
                      >
                        <Trophy className="size-4" />
                      </div>
                      <div className="flex min-w-0 flex-1 flex-col gap-0.5">
                        <span className="truncate text-sm font-semibold text-foreground">
                          {reward.getTitle()}
                        </span>
                        <span className="truncate text-xs text-muted-foreground">
                          {reward.getSinName()} • Semana{" "}
                          {reward.getWeekNumber()} (+{reward.getBonusXp()} XP)
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ) : null}
        </CardContent>
      ) : null}
    </Card>
  );
}
