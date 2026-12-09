import { motion } from "motion/react";
import { CheckCircle2, Download, ScrollText } from "lucide-react";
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
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { MENU_SPRING } from "@/components/menu/menuMotion";
import type { ConfessionReport } from "@/utils/funcs/exames/buildConfessionReport";

interface ConfessionPreparationDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  report: ConfessionReport;
  onDownload: () => void;
  onConfess: () => void;
}

function formatTimesBadge(totalOccurrences: number): string {
  return totalOccurrences === 1 ? "1 vez" : `${totalOccurrences} vezes`;
}

export function ConfessionPreparationDialog({
  open,
  onOpenChange,
  report,
  onDownload,
  onConfess,
}: ConfessionPreparationDialogProps) {
  const hasItems = report.items.length > 0;
  const hasActiveExames = report.examesCount > 0;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="flex max-h-[90vh] flex-col sm:max-w-lg">
        <DialogHeader className="items-center text-center sm:items-start sm:text-left">
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={MENU_SPRING}
            className="mb-1 flex size-12 items-center justify-center rounded-2xl bg-primary/15 text-primary"
          >
            <ScrollText className="size-6" />
          </motion.div>
          <DialogTitle className="text-xl">
            Preparar para a confissão
          </DialogTitle>
          <DialogDescription>
            Resumo dos pecados registrados nos seus exames de consciência ativos
            e a quantidade de vezes cometidos.
          </DialogDescription>
        </DialogHeader>

        <div className="grid grid-cols-3 gap-2">
          <div className="flex flex-col items-center rounded-xl border border-border/70 bg-muted/20 px-2.5 py-2.5 text-center">
            <span className="text-lg font-semibold tabular-nums text-foreground">
              {report.examesCount}
            </span>
            <span className="text-[11px] text-muted-foreground">
              {report.examesCount === 1 ? "Exame" : "Exames"}
            </span>
          </div>
          <div className="flex flex-col items-center rounded-xl border border-border/70 bg-muted/20 px-2.5 py-2.5 text-center">
            <span className="text-lg font-semibold tabular-nums text-foreground">
              {report.totalSinsCount}
            </span>
            <span className="text-[11px] text-muted-foreground">
              {report.totalSinsCount === 1 ? "Pecado" : "Pecados"}
            </span>
          </div>
          <div className="flex flex-col items-center rounded-xl border border-primary/30 bg-primary/10 px-2.5 py-2.5 text-center">
            <span className="text-lg font-semibold tabular-nums text-primary">
              {report.totalOccurrences}
            </span>
            <span className="text-[11px] text-muted-foreground">
              {report.totalOccurrences === 1 ? "Vez" : "Vezes"}
            </span>
          </div>
        </div>

        <Separator />

        {hasItems ? (
          <ScrollArea className="max-h-[42vh] pr-3">
            <div className="flex flex-col gap-2 py-0.5">
              {report.items.map((item, index) => (
                <motion.div
                  key={item.sinId}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    ...MENU_SPRING,
                    delay: Math.min(index * 0.03, 0.24),
                  }}
                  className="flex items-center justify-between gap-3 rounded-xl border border-border/70 bg-card/80 px-3.5 py-2.5"
                >
                  <span className="min-w-0 truncate text-sm font-medium text-foreground">
                    {item.sinName}
                  </span>
                  <Badge variant="secondary" className="shrink-0 tabular-nums">
                    {formatTimesBadge(item.totalOccurrences)}
                  </Badge>
                </motion.div>
              ))}
            </div>
          </ScrollArea>
        ) : (
          <div className="rounded-xl border border-dashed border-border/80 bg-muted/20 px-4 py-6 text-center">
            <p className="text-sm text-muted-foreground">
              {hasActiveExames
                ? "Nenhum pecado foi registrado nos exames de consciência ativos."
                : "Não há exames de consciência ativos para gerar o relatório."}
            </p>
          </div>
        )}

        <DialogFooter className="flex-col-reverse gap-2 sm:flex-row sm:justify-end">
          <Button
            type="button"
            variant="outline"
            onClick={onDownload}
            disabled={!hasItems}
            className="w-full sm:w-auto"
          >
            <Download className="size-4" />
            Baixar
          </Button>
          <Button
            type="button"
            onClick={onConfess}
            disabled={!hasActiveExames}
            className="w-full sm:w-auto"
          >
            <CheckCircle2 className="size-4" />
            Me Confessar
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
