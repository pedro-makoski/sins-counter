import Link from "next/link";
import { motion } from "motion/react";
import {
  Calendar,
  CheckCircle2,
  ChevronRight,
  FileText,
  Sparkles,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { MENU_EASE, MENU_SPRING } from "@/components/menu/menuMotion";
import { formatExameDate } from "@/utils/funcs/exames/formatExameDate";
import { isPastCalendarDay } from "@/utils/funcs/exames/isPastCalendarDay";
import { isSameCalendarDay } from "@/utils/funcs/exames/isSameCalendarDay";
import type { ExameDeConsciencia } from "@/utils/objects/ExameDeConsciencia";

interface ExameHistoryCardProps {
  exame: ExameDeConsciencia;
  sinsCount: number;
  occurrencesCount: number;
  isDissolving?: boolean;
  dissolveDelaySeconds?: number;
}

export function ExameHistoryCard({
  exame,
  sinsCount,
  occurrencesCount,
  isDissolving = false,
  dissolveDelaySeconds = 0,
}: ExameHistoryCardProps) {
  const isToday = isSameCalendarDay(exame.getDia(), new Date());
  const formattedDate = formatExameDate(exame.getDia());
  const hasReflection = exame.getMotivationText().trim().length > 0;
  const isConcluded = exame.getConcluded() || isPastCalendarDay(exame.getDia());
  const xpEarned = exame.getXpEarned();

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 8 }}
      animate={
        isDissolving
          ? {
              opacity: 0,
              x: 24,
              y: -8,
              scale: 0.96,
              filter: "blur(6px)",
              clipPath: "inset(0 100% 0 0)",
            }
          : {
              opacity: 1,
              x: 0,
              y: 0,
              scale: 1,
              filter: "blur(0px)",
              clipPath: "inset(0 0% 0 0)",
            }
      }
      transition={
        isDissolving
          ? {
              duration: 0.52,
              delay: dissolveDelaySeconds,
              ease: MENU_EASE,
            }
          : MENU_SPRING
      }
      className={isDissolving ? "pointer-events-none select-none" : undefined}
    >
      <Link
        href={`/exame/${encodeURIComponent(exame.getId())}`}
        className="group block rounded-2xl outline-none focus-visible:ring-2 focus-visible:ring-ring"
      >
        <Card className="flex-row items-center justify-between gap-3 border-border/70 bg-card/90 p-4 transition-colors group-hover:border-primary/40 sm:p-5">
          <div className="flex min-w-0 flex-1 items-center gap-3.5">
            <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary/15">
              <Calendar className="size-5" />
            </div>

            <div className="flex min-w-0 flex-1 flex-col gap-1">
              <div className="flex flex-wrap items-center gap-2">
                <span className="truncate text-base font-semibold tracking-tight text-foreground group-hover:text-primary">
                  {formattedDate}
                </span>
                {isToday ? <Badge variant="default">Hoje</Badge> : null}
                {isConcluded ? (
                  <Badge variant="secondary" className="gap-1">
                    <CheckCircle2 className="size-3 text-primary" />
                    Concluído
                  </Badge>
                ) : null}
                {isConcluded && xpEarned > 0 ? (
                  <Badge variant="outline" className="gap-1 tabular-nums">
                    <Sparkles className="size-3 text-primary" />+{xpEarned} XP
                  </Badge>
                ) : null}
                {hasReflection ? (
                  <Badge variant="outline" className="gap-1">
                    <FileText className="size-3" />
                    Reflexão
                  </Badge>
                ) : null}
              </div>

              <div className="flex flex-wrap items-center gap-x-3 gap-y-0.5 text-xs text-muted-foreground">
                <span>
                  {sinsCount === 1 ? "1 pecado" : `${sinsCount} pecados`}
                </span>
                <span>
                  {occurrencesCount === 1
                    ? "1 ocorrência"
                    : `${occurrencesCount} ocorrências`}
                </span>
              </div>
            </div>
          </div>

          <ChevronRight className="size-4 shrink-0 text-muted-foreground transition-transform duration-200 group-hover:translate-x-0.5 group-hover:text-primary" />
        </Card>
      </Link>
    </motion.div>
  );
}
