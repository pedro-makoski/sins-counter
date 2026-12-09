import { motion } from "motion/react";
import { Award, CalendarCheck2, Flame } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { MENU_SPRING } from "@/components/menu/menuMotion";
import type { SinStreakSummary } from "@/utils/funcs/sins/calculateSinStreak";

interface SinStreakCardProps {
  streak: SinStreakSummary;
}

export function SinStreakCard({ streak }: SinStreakCardProps) {
  const formattedLastDate = streak.lastOccurrenceDate
    ? new Intl.DateTimeFormat("pt-BR", {
        dateStyle: "medium",
      }).format(streak.lastOccurrenceDate)
    : null;

  const daysLabel =
    streak.currentStreakDays === 1 ? "dia sem o pecado" : "dias sem o pecado";

  return (
    <Card className="border-border/70 bg-card/90">
      <CardHeader className="gap-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <div className="flex size-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
              <Flame className="size-5" />
            </div>
            <div className="flex flex-col gap-0.5">
              <CardTitle className="text-lg">Streak sem o pecado</CardTitle>
              <CardDescription>
                Dias consecutivos desde a última ocorrência registrada.
              </CardDescription>
            </div>
          </div>

          {streak.hasOccurrences ? (
            <Badge variant="secondary" className="gap-1.5 px-2.5 py-1">
              <Award className="size-3.5" />
              Recorde: {streak.bestStreakDays}{" "}
              {streak.bestStreakDays === 1 ? "dia" : "dias"}
            </Badge>
          ) : null}
        </div>
      </CardHeader>

      <CardContent className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        {streak.hasOccurrences ? (
          <>
            <div className="flex items-baseline gap-2.5">
              <motion.span
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={MENU_SPRING}
                className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl"
              >
                {streak.currentStreakDays}
              </motion.span>
              <span className="text-sm font-medium text-muted-foreground">
                {daysLabel}
              </span>
            </div>

            {formattedLastDate ? (
              <div className="inline-flex items-center gap-1.5 text-xs text-muted-foreground">
                <CalendarCheck2 className="size-3.5 text-primary" />
                <span>Última ocorrência em {formattedLastDate}</span>
              </div>
            ) : null}
          </>
        ) : (
          <div className="flex items-center gap-3 rounded-xl border border-border/70 bg-muted/20 px-4 py-3 text-sm text-muted-foreground">
            <CalendarCheck2 className="size-4 shrink-0 text-primary" />
            <span>
              Nenhuma ocorrência registrada até o momento. Seu contador de
              streak começará a acompanhar automaticamente após o primeiro
              registro.
            </span>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
