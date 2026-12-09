import { motion } from "motion/react";
import { Award, CheckCircle2, Sparkles, Trophy } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { MENU_EASE } from "@/components/menu/menuMotion";
import { calculateLevelProgress } from "@/utils/funcs/rewards/calculateLevelProgress";

interface PlayerProgressCardProps {
  totalXp: number;
  concludedExamesCount: number;
  weeklyRewardsCount: number;
}

export function PlayerProgressCard({
  totalXp,
  concludedExamesCount,
  weeklyRewardsCount,
}: PlayerProgressCardProps) {
  const progress = calculateLevelProgress(totalXp);

  return (
    <Card className="border-border/70 bg-card/90">
      <CardHeader className="gap-3">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="flex items-start gap-3">
            <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
              <Sparkles className="size-5" />
            </div>
            <div className="flex flex-col gap-1">
              <div className="flex flex-wrap items-center gap-2">
                <CardTitle className="text-lg sm:text-xl">
                  Sua Pontuação de Perseverança
                </CardTitle>
                <Badge variant="default" className="gap-1">
                  <Award className="size-3" />
                  Nível {progress.level}
                </Badge>
              </div>
              <CardDescription>
                Ganhe XP a cada exame concluído vencendo pecados difíceis e
                desbloqueie prêmios a cada semana livre.
              </CardDescription>
            </div>
          </div>

          <div className="flex items-baseline gap-1 rounded-xl border border-border/70 bg-muted/30 px-3.5 py-2">
            <span className="text-xl font-bold tabular-nums text-foreground sm:text-2xl">
              {progress.totalXp}
            </span>
            <span className="text-xs font-medium text-muted-foreground">
              XP
            </span>
          </div>
        </div>
      </CardHeader>

      <CardContent className="flex flex-col gap-5">
        <div className="flex flex-col gap-2">
          <div className="flex items-center justify-between gap-2 text-xs">
            <span className="font-medium text-foreground">
              Progresso para o Nível {progress.level + 1}
            </span>
            <span className="tabular-nums text-muted-foreground">
              {progress.currentLevelXp} / {progress.nextLevelXp} XP (faltam{" "}
              {progress.remainingXp} XP)
            </span>
          </div>
          <div className="h-3 w-full overflow-hidden rounded-full bg-muted">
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
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div className="flex items-center gap-3 rounded-xl border border-border/70 bg-muted/20 px-4 py-3">
            <div className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
              <CheckCircle2 className="size-4" />
            </div>
            <div className="flex flex-col">
              <span className="text-xs text-muted-foreground">
                Exames concluídos
              </span>
              <span className="text-base font-semibold tabular-nums text-foreground">
                {concludedExamesCount}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-3 rounded-xl border border-border/70 bg-muted/20 px-4 py-3">
            <div className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-amber-500/15 text-amber-600 dark:text-amber-400">
              <Trophy className="size-4" />
            </div>
            <div className="flex flex-col">
              <span className="text-xs text-muted-foreground">
                Prêmios semanais conquistados
              </span>
              <span className="text-base font-semibold tabular-nums text-foreground">
                {weeklyRewardsCount}
              </span>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
