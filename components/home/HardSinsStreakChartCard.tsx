import Link from "next/link";
import { motion } from "motion/react";
import { Award, ChevronRight, Flame, Trophy } from "lucide-react";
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
import { MENU_EASE } from "@/components/menu/menuMotion";
import type { HardSinStreakComparisonItem } from "@/utils/funcs/sins/buildHardSinsStreakComparison";

interface HardSinsStreakChartCardProps {
  items: HardSinStreakComparisonItem[];
}

function formatDaysLabel(days: number): string {
  return days === 1 ? "1 dia" : `${days} dias`;
}

export function HardSinsStreakChartCard({
  items,
}: HardSinsStreakChartCardProps) {
  const maxScaleDays = Math.max(
    ...items.map((item) =>
      Math.max(item.currentStreakDays, item.bestStreakDays),
    ),
    1,
  );
  const highestCurrentStreak = items.reduce(
    (highest, item) => Math.max(highest, item.currentStreakDays),
    0,
  );
  const highestRecordStreak = items.reduce(
    (highest, item) => Math.max(highest, item.bestStreakDays),
    0,
  );

  return (
    <Card className="border-border/70 bg-card/90">
      <CardHeader className="gap-3">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
          <div className="flex items-start gap-3">
            <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-destructive/10 text-destructive">
              <Flame className="size-5" />
            </div>
            <div className="flex flex-col gap-1">
              <CardTitle className="text-lg sm:text-xl">
                Streak dos pecados difíceis
              </CardTitle>
              <CardDescription>
                Compare sua sequência atual de dias sem cometer cada pecado
                difícil em relação ao seu recorde.
              </CardDescription>
            </div>
          </div>

          {items.length > 0 ? (
            <div className="flex flex-wrap items-center gap-3 text-xs text-muted-foreground">
              <span className="inline-flex items-center gap-1.5">
                <span className="size-2.5 rounded-full bg-primary" />
                Streak atual
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="size-2.5 rounded-full bg-muted-foreground/40" />
                Recorde
              </span>
            </div>
          ) : null}
        </div>
      </CardHeader>

      <CardContent className="flex flex-col gap-5">
        {items.length === 0 ? (
          <div className="flex flex-col items-center gap-3 rounded-xl border border-dashed border-border/80 bg-muted/15 px-4 py-8 text-center">
            <div className="flex size-11 items-center justify-center rounded-2xl bg-primary/10 text-primary">
              <Trophy className="size-5" />
            </div>
            <div className="flex flex-col gap-1">
              <p className="text-sm font-medium text-foreground">
                Nenhum pecado difícil cadastrado ainda
              </p>
              <p className="max-w-md text-xs text-muted-foreground">
                Marque pecados com a opção &ldquo;Se é Difícil&rdquo; para
                acompanhar aqui o gráfico comparativo de streak em relação ao
                seu recorde.
              </p>
            </div>
            <Link
              href="/pecados"
              className={buttonVariants({ variant: "outline", size: "sm" })}
            >
              Gerenciar pecados
            </Link>
          </div>
        ) : (
          <>
            <div className="flex flex-col gap-4">
              {items.map((item, index) => {
                const currentWidthPercent =
                  item.currentStreakDays > 0
                    ? Math.max(
                        6,
                        Math.round(
                          (item.currentStreakDays / maxScaleDays) * 100,
                        ),
                      )
                    : 0;
                const recordWidthPercent =
                  item.bestStreakDays > 0
                    ? Math.max(
                        6,
                        Math.round((item.bestStreakDays / maxScaleDays) * 100),
                      )
                    : 0;

                return (
                  <div
                    key={item.sinId}
                    className="flex flex-col gap-2.5 rounded-xl border border-border/70 bg-muted/15 p-3.5 sm:p-4"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <Link
                        href={`/pecados/${encodeURIComponent(item.sinId)}`}
                        className="group inline-flex min-w-0 items-center gap-1.5 text-sm font-semibold text-foreground outline-none hover:text-primary focus-visible:ring-2 focus-visible:ring-ring"
                      >
                        <span className="truncate">{item.sinName}</span>
                        <ChevronRight className="size-3.5 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:text-primary" />
                      </Link>

                      {!item.hasOccurrences ? (
                        <Badge variant="outline">Sem ocorrências</Badge>
                      ) : item.isAtRecord ? (
                        <Badge variant="default" className="gap-1">
                          <Award className="size-3" />
                          No recorde!
                        </Badge>
                      ) : (
                        <Badge variant="secondary">
                          {item.progressPercent}% do recorde
                        </Badge>
                      )}
                    </div>

                    <div className="flex flex-col gap-2">
                      <div className="grid grid-cols-[4.5rem_1fr_4.5rem] items-center gap-2.5 text-xs">
                        <span className="font-medium text-foreground">
                          Atual
                        </span>
                        <div className="h-3 w-full overflow-hidden rounded-full bg-muted">
                          <motion.div
                            initial={{ scaleX: 0 }}
                            animate={{ scaleX: 1 }}
                            transition={{
                              duration: 0.45,
                              delay: index * 0.05,
                              ease: MENU_EASE,
                            }}
                            style={{ width: `${currentWidthPercent}%` }}
                            className="h-full origin-left rounded-full bg-primary"
                          />
                        </div>
                        <span className="text-right font-semibold tabular-nums text-foreground">
                          {formatDaysLabel(item.currentStreakDays)}
                        </span>
                      </div>

                      <div className="grid grid-cols-[4.5rem_1fr_4.5rem] items-center gap-2.5 text-xs">
                        <span className="text-muted-foreground">Recorde</span>
                        <div className="h-3 w-full overflow-hidden rounded-full bg-muted">
                          <motion.div
                            initial={{ scaleX: 0 }}
                            animate={{ scaleX: 1 }}
                            transition={{
                              duration: 0.45,
                              delay: index * 0.05 + 0.05,
                              ease: MENU_EASE,
                            }}
                            style={{ width: `${recordWidthPercent}%` }}
                            className="h-full origin-left rounded-full bg-muted-foreground/45"
                          />
                        </div>
                        <span className="text-right font-medium tabular-nums text-muted-foreground">
                          {formatDaysLabel(item.bestStreakDays)}
                        </span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            <Separator />

            <div className="grid grid-cols-1 gap-3 text-xs sm:grid-cols-3">
              <div className="flex flex-col gap-0.5 rounded-xl bg-muted/30 px-3.5 py-2.5">
                <span className="text-muted-foreground">Pecados difíceis</span>
                <span className="text-sm font-semibold text-foreground">
                  {items.length}
                </span>
              </div>

              <div className="flex flex-col gap-0.5 rounded-xl bg-muted/30 px-3.5 py-2.5">
                <span className="text-muted-foreground">
                  Melhor streak atual
                </span>
                <span className="text-sm font-semibold text-foreground">
                  {formatDaysLabel(highestCurrentStreak)}
                </span>
              </div>

              <div className="flex flex-col gap-0.5 rounded-xl bg-muted/30 px-3.5 py-2.5">
                <span className="text-muted-foreground">
                  Maior recorde geral
                </span>
                <span className="text-sm font-semibold text-foreground">
                  {formatDaysLabel(highestRecordStreak)}
                </span>
              </div>
            </div>
          </>
        )}
      </CardContent>
    </Card>
  );
}
