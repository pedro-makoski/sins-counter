import { useState } from "react";
import { motion } from "motion/react";
import { BarChart3 } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { MENU_EASE } from "@/components/menu/menuMotion";
import type { MonthlyOccurrencePoint } from "@/utils/funcs/sins/buildMonthlyOccurrences";

interface SinMonthlyChartCardProps {
  monthlyData: MonthlyOccurrencePoint[];
  isHardToResolve: boolean;
}

export function SinMonthlyChartCard({
  monthlyData,
  isHardToResolve,
}: SinMonthlyChartCardProps) {
  const [selectedKey, setSelectedKey] = useState<string | null>(
    monthlyData[monthlyData.length - 1]?.key ?? null,
  );

  const maxOccurrences = Math.max(
    ...monthlyData.map((point) => point.occurrences),
    0,
  );
  const totalYearOccurrences = monthlyData.reduce(
    (sum, point) => sum + point.occurrences,
    0,
  );
  const monthlyAverage =
    monthlyData.length > 0 ? totalYearOccurrences / monthlyData.length : 0;

  const peakPoint = monthlyData.reduce<MonthlyOccurrencePoint | null>(
    (highest, current) => {
      if (current.occurrences === 0) {
        return highest;
      }
      if (!highest || current.occurrences > highest.occurrences) {
        return current;
      }
      return highest;
    },
    null,
  );

  const activePoint =
    monthlyData.find((point) => point.key === selectedKey) ??
    monthlyData[monthlyData.length - 1] ??
    null;

  return (
    <Card className="border-border/70 bg-card/90">
      <CardHeader className="gap-3">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
          <div className="flex items-center gap-2.5">
            <div className="flex size-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
              <BarChart3 className="size-5" />
            </div>
            <div className="flex flex-col gap-0.5">
              <CardTitle className="text-lg">Ocorrências por mês</CardTitle>
              <CardDescription>
                Quantidade de ocorrências registradas nos últimos 12 meses.
              </CardDescription>
            </div>
          </div>

          {activePoint ? (
            <Badge variant="outline" className="w-fit gap-1.5 px-2.5 py-1">
              <span className="font-semibold text-foreground">
                {activePoint.monthFullLabel}:
              </span>
              <span>
                {activePoint.occurrences}{" "}
                {activePoint.occurrences === 1 ? "ocorrência" : "ocorrências"}
              </span>
            </Badge>
          ) : null}
        </div>
      </CardHeader>

      <CardContent className="flex flex-col gap-5">
        <div className="relative pt-4">
          <div className="pointer-events-none absolute inset-x-0 top-4 bottom-8 flex flex-col justify-between">
            <div className="border-t border-dashed border-border/60" />
            <div className="border-t border-dashed border-border/60" />
            <div className="border-t border-dashed border-border/60" />
            <div className="border-t border-border/80" />
          </div>

          <div className="relative grid h-48 grid-cols-12 items-end gap-1.5 sm:gap-2.5">
            {monthlyData.map((point, index) => {
              const isSelected = activePoint?.key === point.key;
              const barPercentage =
                maxOccurrences > 0
                  ? Math.max(
                      point.occurrences > 0 ? 12 : 3,
                      Math.round((point.occurrences / maxOccurrences) * 100),
                    )
                  : 3;

              return (
                <button
                  key={point.key}
                  type="button"
                  onClick={() => setSelectedKey(point.key)}
                  onMouseEnter={() => setSelectedKey(point.key)}
                  aria-label={`${point.monthFullLabel}: ${point.occurrences} ocorrências`}
                  className="group flex h-full cursor-pointer flex-col items-center justify-end gap-2 rounded-lg outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <div className="flex h-full w-full flex-col items-center justify-end">
                    <span
                      className="mb-1 text-[10px] font-semibold tabular-nums transition-opacity sm:text-xs"
                      data-active={isSelected}
                    >
                      {point.occurrences > 0 ? (
                        <span
                          className={
                            isSelected
                              ? "text-foreground"
                              : "text-muted-foreground"
                          }
                        >
                          {point.occurrences}
                        </span>
                      ) : (
                        <span className="opacity-0">0</span>
                      )}
                    </span>

                    <div className="flex h-32 w-full items-end justify-center">
                      <motion.div
                        initial={{ scaleY: 0 }}
                        animate={{ scaleY: 1 }}
                        transition={{
                          duration: 0.35,
                          delay: index * 0.025,
                          ease: MENU_EASE,
                        }}
                        style={{ height: `${barPercentage}%` }}
                        className={
                          point.occurrences === 0
                            ? "w-full max-w-7 origin-bottom rounded-t-md bg-muted transition-colors group-hover:bg-muted-foreground/30"
                            : isHardToResolve
                              ? isSelected
                                ? "w-full max-w-7 origin-bottom rounded-t-md bg-destructive shadow-xs transition-colors"
                                : "w-full max-w-7 origin-bottom rounded-t-md bg-destructive/70 transition-colors group-hover:bg-destructive"
                              : isSelected
                                ? "w-full max-w-7 origin-bottom rounded-t-md bg-primary shadow-xs transition-colors"
                                : "w-full max-w-7 origin-bottom rounded-t-md bg-primary/70 transition-colors group-hover:bg-primary"
                        }
                      />
                    </div>
                  </div>

                  <span
                    className={
                      isSelected
                        ? "text-[10px] font-semibold text-foreground sm:text-xs"
                        : "text-[10px] text-muted-foreground sm:text-xs"
                    }
                  >
                    {point.monthShortLabel}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <Separator />

        <div className="grid grid-cols-1 gap-3 text-xs sm:grid-cols-3">
          <div className="flex flex-col gap-0.5 rounded-xl bg-muted/30 px-3.5 py-2.5">
            <span className="text-muted-foreground">Total (12 meses)</span>
            <span className="text-sm font-semibold text-foreground">
              {totalYearOccurrences}{" "}
              {totalYearOccurrences === 1 ? "ocorrência" : "ocorrências"}
            </span>
          </div>

          <div className="flex flex-col gap-0.5 rounded-xl bg-muted/30 px-3.5 py-2.5">
            <span className="text-muted-foreground">Média mensal</span>
            <span className="text-sm font-semibold text-foreground">
              {monthlyAverage.toFixed(1).replace(".", ",")} / mês
            </span>
          </div>

          <div className="flex flex-col gap-0.5 rounded-xl bg-muted/30 px-3.5 py-2.5">
            <span className="text-muted-foreground">
              Mês com mais registros
            </span>
            <span className="text-sm font-semibold text-foreground">
              {peakPoint
                ? `${peakPoint.monthFullLabel} (${peakPoint.occurrences})`
                : "Sem ocorrências"}
            </span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
