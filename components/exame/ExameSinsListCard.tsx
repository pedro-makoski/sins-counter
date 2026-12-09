import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import {
  AlertTriangle,
  Flame,
  ListChecks,
  Minus,
  Plus,
  Trash2,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { MENU_SPRING } from "@/components/menu/menuMotion";
import type { ExameSinRecord } from "@/utils/funcs/exames/collectExameSinRecords";

interface ExameSinsListCardProps {
  records: ExameSinRecord[];
  onOpenAddDialog: () => void;
  onUpdateQuantity: (
    sinId: string,
    historicId: string,
    nextQuantity: number,
  ) => void;
  onUpdateDescription: (
    sinId: string,
    historicId: string,
    nextDescription: string,
  ) => void;
  onRemoveRecord: (sinId: string, historicId: string) => void;
}

export function ExameSinsListCard({
  records,
  onOpenAddDialog,
  onUpdateQuantity,
  onUpdateDescription,
  onRemoveRecord,
}: ExameSinsListCardProps) {
  const totalOccurrences = records.reduce(
    (sum, record) => sum + record.historic.getQuantTimes(),
    0,
  );

  return (
    <Card className="border-border/70 bg-card/90">
      <CardHeader className="gap-3">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
          <div className="flex items-start gap-3">
            <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
              <ListChecks className="size-5" />
            </div>
            <div className="flex flex-col gap-1">
              <div className="flex flex-wrap items-center gap-2">
                <CardTitle className="text-lg">Pecados do dia</CardTitle>
                <Badge variant="secondary">
                  {totalOccurrences}{" "}
                  {totalOccurrences === 1 ? "ocorrência" : "ocorrências"}
                </Badge>
              </div>
              <CardDescription>
                Cada pecado adicionado aqui é registrado automaticamente no
                histórico daquele pecado.
              </CardDescription>
            </div>
          </div>

          <Button
            type="button"
            size="sm"
            onClick={onOpenAddDialog}
            className="w-full sm:w-auto"
          >
            <Plus className="size-4" />
            Adicionar pecado
          </Button>
        </div>
      </CardHeader>

      <CardContent>
        {records.length === 0 ? (
          <div className="flex flex-col items-center gap-3 rounded-xl border border-dashed border-border/80 bg-muted/15 px-4 py-8 text-center">
            <p className="text-sm font-medium text-foreground">
              Nenhum pecado registrado neste exame ainda
            </p>
            <p className="max-w-md text-xs text-muted-foreground">
              Clique em &ldquo;Adicionar pecado&rdquo; para registrar os pecados
              do dia e a quantidade de vezes de cada um.
            </p>
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={onOpenAddDialog}
            >
              <Plus className="size-4" />
              Adicionar primeiro pecado
            </Button>
          </div>
        ) : (
          <div className="flex flex-col gap-2.5">
            <AnimatePresence mode="popLayout">
              {records.map(({ sin, historic }) => {
                const isHard = sin.getIsHardToResolve();
                const currentQty = historic.getQuantTimes();

                return (
                  <motion.div
                    key={historic.getId()}
                    layout
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    transition={MENU_SPRING}
                    className="flex flex-col gap-3 rounded-xl border border-border/70 bg-muted/20 p-3.5"
                  >
                    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                      <Link
                        href={`/pecados/${encodeURIComponent(sin.getId())}`}
                        className="group flex min-w-0 flex-1 items-center gap-3 rounded-lg outline-none focus-visible:ring-2 focus-visible:ring-ring"
                      >
                        <div className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-background text-primary shadow-2xs">
                          {isHard ? (
                            <AlertTriangle className="size-4 text-destructive" />
                          ) : (
                            <Flame className="size-4" />
                          )}
                        </div>

                        <div className="flex min-w-0 flex-wrap items-center gap-2">
                          <span className="truncate font-medium text-foreground group-hover:text-primary">
                            {sin.getName()}
                          </span>
                          {isHard ? (
                            <Badge variant="destructive">Difícil</Badge>
                          ) : null}
                        </div>
                      </Link>

                      <div className="flex items-center justify-between gap-2 sm:justify-end">
                        <div className="flex items-center gap-1.5">
                          <Button
                            type="button"
                            variant="outline"
                            size="icon-xs"
                            disabled={currentQty <= 1}
                            onClick={() =>
                              onUpdateQuantity(
                                sin.getId(),
                                historic.getId(),
                                Math.max(1, currentQty - 1),
                              )
                            }
                            aria-label={`Diminuir quantidade de ${sin.getName()}`}
                          >
                            <Minus className="size-3" />
                          </Button>

                          <Badge
                            variant="secondary"
                            className="min-w-14 justify-center px-2 py-0.5 tabular-nums"
                          >
                            {currentQty} {currentQty === 1 ? "vez" : "vezes"}
                          </Badge>

                          <Button
                            type="button"
                            variant="outline"
                            size="icon-xs"
                            onClick={() =>
                              onUpdateQuantity(
                                sin.getId(),
                                historic.getId(),
                                currentQty + 1,
                              )
                            }
                            aria-label={`Aumentar quantidade de ${sin.getName()}`}
                          >
                            <Plus className="size-3" />
                          </Button>
                        </div>

                        <Button
                          type="button"
                          variant="ghost"
                          size="icon-sm"
                          onClick={() =>
                            onRemoveRecord(sin.getId(), historic.getId())
                          }
                          aria-label={`Remover ${sin.getName()} deste exame`}
                          className="text-muted-foreground hover:bg-destructive/10 hover:text-destructive"
                        >
                          <Trash2 className="size-4" />
                        </Button>
                      </div>
                    </div>

                    <Textarea
                      value={historic.getDescription()}
                      onChange={(event) =>
                        onUpdateDescription(
                          sin.getId(),
                          historic.getId(),
                          event.target.value,
                        )
                      }
                      placeholder="Escreva uma descrição ou contexto sobre este pecado no dia..."
                      aria-label={`Descrição de ${sin.getName()} no dia`}
                      className="min-h-16 resize-y bg-background/70 text-sm"
                    />
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
