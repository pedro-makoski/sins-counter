import Link from "next/link";
import { motion } from "motion/react";
import {
  AlertTriangle,
  ChevronRight,
  Flame,
  Pencil,
  Trash2,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { MENU_SPRING } from "@/components/menu/menuMotion";
import { calculateSinOccurrences } from "@/utils/funcs/sins/calculateSinOccurrences";
import type { Sin } from "@/utils/objects/Sin";

interface SinListCardProps {
  sin: Sin;
  onEdit: (sin: Sin) => void;
  onDelete: (sin: Sin) => void;
}

export function SinListCard({ sin, onEdit, onDelete }: SinListCardProps) {
  const isHard = sin.getIsHardToResolve();
  const historicCount = sin.getHistoric().length;
  const totalOccurrences = calculateSinOccurrences(sin);

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={MENU_SPRING}
    >
      <Card className="group flex-row items-center justify-between gap-3 border-border/70 bg-card/90 p-4 transition-colors hover:border-primary/40 sm:p-5">
        <Link
          href={`/pecados/${encodeURIComponent(sin.getId())}`}
          className="flex min-w-0 flex-1 items-center gap-3.5 rounded-lg outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary/15">
            {isHard ? (
              <AlertTriangle className="size-5 text-destructive" />
            ) : (
              <Flame className="size-5" />
            )}
          </div>

          <div className="flex min-w-0 flex-1 flex-col gap-1">
            <div className="flex flex-wrap items-center gap-2">
              <span className="truncate text-base font-semibold tracking-tight text-foreground group-hover:text-primary">
                {sin.getName()}
              </span>
              <Badge variant={isHard ? "destructive" : "secondary"}>
                {isHard ? "Difícil" : "Comum"}
              </Badge>
            </div>

            <div className="flex flex-wrap items-center gap-x-3 gap-y-0.5 text-xs text-muted-foreground">
              <span>
                {historicCount === 1
                  ? "1 registro"
                  : `${historicCount} registros`}
              </span>
              <span>
                {totalOccurrences === 1
                  ? "1 ocorrência"
                  : `${totalOccurrences} ocorrências`}
              </span>
            </div>
          </div>

          <ChevronRight className="hidden size-4 shrink-0 text-muted-foreground transition-transform duration-200 group-hover:translate-x-0.5 group-hover:text-primary sm:block" />
        </Link>

        <div className="flex shrink-0 items-center gap-1">
          <Button
            type="button"
            variant="ghost"
            size="icon-sm"
            onClick={() => onEdit(sin)}
            aria-label={`Editar ${sin.getName()}`}
            className="text-muted-foreground hover:text-foreground"
          >
            <Pencil className="size-4" />
          </Button>
          <Button
            type="button"
            variant="ghost"
            size="icon-sm"
            onClick={() => onDelete(sin)}
            aria-label={`Excluir ${sin.getName()}`}
            className="text-muted-foreground hover:bg-destructive/10 hover:text-destructive"
          >
            <Trash2 className="size-4" />
          </Button>
        </div>
      </Card>
    </motion.div>
  );
}
