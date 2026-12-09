import { motion } from "motion/react";
import { Award, ShieldCheck, Sparkles, Trophy } from "lucide-react";
import { cn } from "cn";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Separator } from "@/components/ui/separator";
import { MENU_EASE, MENU_SPRING } from "@/components/menu/menuMotion";
import { getRewardTierStyle } from "@/components/rewards/rewardTierStyles";
import { calculateLevelProgress } from "@/utils/funcs/rewards/calculateLevelProgress";
import type { ExameRewardBreakdown } from "@/utils/funcs/rewards/evaluateRewardsProgress";

interface ExameRewardDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  breakdown: ExameRewardBreakdown | null;
  totalUserXp: number;
}

export function ExameRewardDialog({
  open,
  onOpenChange,
  breakdown,
  totalUserXp,
}: ExameRewardDialogProps) {
  if (!breakdown) {
    return null;
  }

  const progress = calculateLevelProgress(totalUserXp);
  const hasWeeklyRewards = breakdown.weeklyRewards.length > 0;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-lg">
        <DialogHeader className="items-center text-center">
          <motion.div
            initial={{ scale: 0.7, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={MENU_SPRING}
            className="mb-2 flex size-14 items-center justify-center rounded-2xl bg-primary/15 text-primary"
          >
            {hasWeeklyRewards ? (
              <Trophy className="size-7 text-amber-500" />
            ) : (
              <Sparkles className="size-7" />
            )}
          </motion.div>

          <DialogTitle className="text-xl">
            {hasWeeklyRewards
              ? "Exame concluído e prêmio conquistado!"
              : "Exame de consciência concluído!"}
          </DialogTitle>
          <DialogDescription>
            Confira a pontuação em XP pelos pecados difíceis não cometidos e
            seus prêmios semanais.
          </DialogDescription>
        </DialogHeader>

        <div className="flex flex-col gap-4 py-1">
          <div className="flex items-center justify-between rounded-xl border border-primary/30 bg-primary/10 px-4 py-3">
            <span className="text-sm font-medium text-foreground">
              Total ganho neste exame
            </span>
            <span className="text-xl font-bold tabular-nums text-primary">
              +{breakdown.totalXp} XP
            </span>
          </div>

          {breakdown.avoidedHardSins.length > 0 ? (
            <div className="flex flex-col gap-2">
              <div className="flex items-center justify-between text-xs font-medium text-muted-foreground">
                <span>Pecados difíceis evitados</span>
                <span className="tabular-nums text-foreground">
                  +{breakdown.dailyXp} XP
                </span>
              </div>
              <div className="flex flex-col gap-1.5">
                {breakdown.avoidedHardSins.map((item) => (
                  <div
                    key={item.sinId}
                    className="flex items-center justify-between gap-2 rounded-lg border border-border/70 bg-muted/20 px-3 py-2 text-xs"
                  >
                    <span className="inline-flex min-w-0 items-center gap-2 font-medium text-foreground">
                      <ShieldCheck className="size-4 shrink-0 text-primary" />
                      <span className="truncate">{item.sinName}</span>
                    </span>
                    <span className="shrink-0 font-semibold tabular-nums text-primary">
                      +{item.xp} XP
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <p className="rounded-xl border border-border/70 bg-muted/20 px-3.5 py-3 text-center text-xs text-muted-foreground">
              Nenhum pecado difícil evitado contabilizou XP neste exame.
              Continue perseverando amanhã!
            </p>
          )}

          {hasWeeklyRewards ? (
            <div className="flex flex-col gap-2">
              <div className="flex items-center justify-between text-xs font-medium text-muted-foreground">
                <span>Prêmios semanais desbloqueados</span>
                <span className="tabular-nums text-amber-600 dark:text-amber-400">
                  +{breakdown.weeklyBonusXp} XP bônus
                </span>
              </div>
              <div className="flex flex-col gap-2">
                {breakdown.weeklyRewards.map((reward) => {
                  const tierStyle = getRewardTierStyle(reward.getTier());

                  return (
                    <motion.div
                      key={reward.getId()}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={MENU_SPRING}
                      className="flex items-center gap-3 rounded-xl border border-amber-500/35 bg-amber-500/10 p-3"
                    >
                      <div
                        className={cn(
                          "flex size-10 shrink-0 items-center justify-center rounded-xl",
                          tierStyle.iconContainerClassName,
                        )}
                      >
                        <Trophy className="size-5" />
                      </div>
                      <div className="flex min-w-0 flex-1 flex-col gap-0.5">
                        <div className="flex flex-wrap items-center gap-1.5">
                          <span className="truncate text-sm font-semibold text-foreground">
                            {reward.getTitle()}
                          </span>
                          <Badge
                            variant="outline"
                            className={cn(
                              "text-[10px]",
                              tierStyle.badgeClassName,
                            )}
                          >
                            {tierStyle.label}
                          </Badge>
                        </div>
                        <span className="truncate text-xs text-muted-foreground">
                          {reward.getSinName()} • Semana{" "}
                          {reward.getWeekNumber()} ({reward.getDaysClean()} dias
                          sem cometer)
                        </span>
                      </div>
                      <span className="shrink-0 text-xs font-bold tabular-nums text-primary">
                        +{reward.getBonusXp()} XP
                      </span>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          ) : null}

          <Separator />

          <div className="flex flex-col gap-2">
            <div className="flex items-center justify-between text-xs">
              <span className="inline-flex items-center gap-1.5 font-semibold text-foreground">
                <Award className="size-4 text-primary" />
                Nível {progress.level}
              </span>
              <span className="tabular-nums text-muted-foreground">
                {progress.totalXp} XP totais
              </span>
            </div>
            <div className="h-2.5 w-full overflow-hidden rounded-full bg-muted">
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.5, ease: MENU_EASE }}
                style={{
                  width: `${progress.progressPercent > 0 ? Math.max(4, progress.progressPercent) : 0}%`,
                }}
                className="h-full origin-left rounded-full bg-primary"
              />
            </div>
            <p className="text-[11px] text-muted-foreground">
              {progress.currentLevelXp}/{progress.nextLevelXp} XP para o nível{" "}
              {progress.level + 1}
            </p>
          </div>
        </div>

        <DialogFooter>
          <Button
            type="button"
            onClick={() => onOpenChange(false)}
            className="w-full sm:w-auto"
          >
            Continuar
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
