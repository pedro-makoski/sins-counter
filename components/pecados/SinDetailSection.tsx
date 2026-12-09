import { useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/router";
import { motion } from "motion/react";
import {
  AlertTriangle,
  ArrowLeft,
  CalendarClock,
  Flame,
  History,
  Pencil,
  ShieldAlert,
  Trash2,
} from "lucide-react";
import { cn } from "cn";
import { Badge } from "@/components/ui/badge";
import { Button, buttonVariants } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Switch } from "@/components/ui/switch";
import {
  sectionCardVariants,
  sectionContentVariants,
} from "@/components/menu/menuMotion";
import { setData } from "@/lib/store/saveObjectSlice";
import { useAppDispatch } from "@/lib/store/useAppDispatch";
import { useAppSelector } from "@/lib/store/useAppSelector";
import { buildMonthlyOccurrences } from "@/utils/funcs/sins/buildMonthlyOccurrences";
import { calculateSinOccurrences } from "@/utils/funcs/sins/calculateSinOccurrences";
import { calculateSinStreak } from "@/utils/funcs/sins/calculateSinStreak";
import { findSinById } from "@/utils/funcs/sins/findSinById";
import { evaluateRewardsProgress } from "@/utils/funcs/rewards/evaluateRewardsProgress";
import { syncSaveObjectRewards } from "@/utils/funcs/rewards/syncSaveObjectRewards";
import { SinWeeklyRewardsCard } from "@/components/rewards/SinWeeklyRewardsCard";
import type { Sin } from "@/utils/objects/Sin";
import { DeleteSinAlertDialog } from "./DeleteSinAlertDialog";
import { SinFormDialog, type SinFormValues } from "./SinFormDialog";
import { SinMonthlyChartCard } from "./SinMonthlyChartCard";
import { SinStreakCard } from "./SinStreakCard";

interface SinDetailSectionProps {
  sinId: string;
}

export function SinDetailSection({ sinId }: SinDetailSectionProps) {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const saveObject = useAppSelector((state) => state.saveObject.saveObject);
  const sins = saveObject.getSins();
  const exames = saveObject.getExamesDeConsciencia();
  const sin = findSinById(sins, sinId);

  const [isEditOpen, setIsEditOpen] = useState(false);
  const [sinToDelete, setSinToDelete] = useState<Sin | null>(null);

  const streak = useMemo(() => (sin ? calculateSinStreak(sin) : null), [sin]);
  const monthlyData = useMemo(
    () => (sin ? buildMonthlyOccurrences(sin, 12) : []),
    [sin],
  );
  const rewardsSummary = useMemo(
    () => evaluateRewardsProgress(exames, sins),
    [exames, sins],
  );
  const sinWeeklyRewards = useMemo(
    () =>
      rewardsSummary.allRewards.filter((reward) => reward.getSinId() === sinId),
    [rewardsSummary, sinId],
  );
  const sinNextMilestone = rewardsSummary.nextMilestonesBySinId[sinId];

  if (!sin || !streak) {
    return (
      <motion.section
        key="section-sin-not-found"
        variants={sectionContentVariants}
        initial="hidden"
        animate="visible"
        className="flex flex-col gap-6"
      >
        <Card className="border-border/70 bg-card/90 text-center">
          <CardHeader className="items-center">
            <div className="mb-2 flex size-12 items-center justify-center rounded-2xl bg-destructive/10 text-destructive">
              <AlertTriangle className="size-6" />
            </div>
            <CardTitle className="text-xl">Pecado não encontrado</CardTitle>
            <CardDescription className="max-w-md">
              O pecado solicitado não existe ou foi removido da sua lista.
            </CardDescription>
          </CardHeader>
          <CardContent className="flex justify-center">
            <Link
              href="/pecados"
              className={buttonVariants({ variant: "default" })}
            >
              <ArrowLeft className="size-4" />
              Voltar para Pecados
            </Link>
          </CardContent>
        </Card>
      </motion.section>
    );
  }

  const isHard = sin.getIsHardToResolve();
  const historicEntries = sin.getHistoric();
  const totalOccurrences = calculateSinOccurrences(sin);

  function updateSin(values: SinFormValues) {
    dispatch(
      setData((actual) => {
        const updatedSins = actual.getSins().map((item) => {
          if (item.getId() === sinId) {
            item.setName(values.name);
            item.setIsHardToResolve(values.isHardToResolve);
          }
          return item;
        });
        actual.setSins(updatedSins);
        syncSaveObjectRewards(actual);
      }),
    );
  }

  function toggleHardToResolve(checked: boolean) {
    dispatch(
      setData((actual) => {
        const updatedSins = actual.getSins().map((item) => {
          if (item.getId() === sinId) {
            item.setIsHardToResolve(checked);
          }
          return item;
        });
        actual.setSins(updatedSins);
        syncSaveObjectRewards(actual);
      }),
    );
  }

  function deleteCurrentSin(target: Sin) {
    const targetId = target.getId();
    dispatch(
      setData((actual) => {
        const remainingSins = actual
          .getSins()
          .filter((item) => item.getId() !== targetId);
        actual.setSins(remainingSins);
        syncSaveObjectRewards(actual);
      }),
    );
    void router.push("/pecados");
  }

  return (
    <motion.section
      key={`section-sin-${sin.getId()}`}
      variants={sectionContentVariants}
      initial="hidden"
      animate="visible"
      className="flex flex-col gap-6"
    >
      <motion.div
        variants={sectionCardVariants}
        className="flex flex-wrap items-center justify-between gap-3"
      >
        <Link
          href="/pecados"
          className={cn(
            buttonVariants({ variant: "ghost", size: "sm" }),
            "-ml-2 text-muted-foreground hover:text-foreground",
          )}
        >
          <ArrowLeft className="size-4" />
          Voltar para Pecados
        </Link>

        <div className="flex items-center gap-2">
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => setIsEditOpen(true)}
          >
            <Pencil className="size-4" />
            Editar
          </Button>
          <Button
            type="button"
            variant="destructive"
            size="sm"
            onClick={() => setSinToDelete(sin)}
          >
            <Trash2 className="size-4" />
            Excluir
          </Button>
        </div>
      </motion.div>

      <motion.div variants={sectionCardVariants}>
        <Card className="border-border/70 bg-card/90">
          <CardHeader className="gap-4">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
              <div className="flex items-start gap-3.5">
                <div className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                  {isHard ? (
                    <AlertTriangle className="size-6 text-destructive" />
                  ) : (
                    <Flame className="size-6" />
                  )}
                </div>
                <div className="flex flex-col gap-1.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <CardTitle className="text-2xl sm:text-3xl">
                      {sin.getName()}
                    </CardTitle>
                    <Badge variant={isHard ? "destructive" : "secondary"}>
                      {isHard ? "Difícil de resolver" : "Comum"}
                    </Badge>
                  </div>
                  <CardDescription>
                    Acompanhe os detalhes, nível de dificuldade, streak e
                    histórico mensal deste pecado.
                  </CardDescription>
                </div>
              </div>

              <Link
                href={`/tentacao/${sin.getId()}`}
                className={cn(
                  buttonVariants({ variant: "default", size: "lg" }),
                  "w-full shrink-0 sm:w-auto",
                )}
              >
                <ShieldAlert className="size-4" />
                Ajude na tentação
              </Link>
            </div>

            <Separator />

            <div className="flex items-center justify-between gap-4 rounded-xl border border-border/80 bg-muted/20 p-3.5">
              <div className="flex flex-col gap-0.5">
                <Label
                  htmlFor="detail-hard-switch"
                  className="cursor-pointer text-sm font-medium"
                >
                  Se é Difícil
                </Label>
                <span className="text-xs text-muted-foreground">
                  Indica se este pecado exige acompanhamento mais atento.
                </span>
              </div>
              <Switch
                id="detail-hard-switch"
                checked={isHard}
                onCheckedChange={toggleHardToResolve}
              />
            </div>
          </CardHeader>
        </Card>
      </motion.div>

      <motion.div variants={sectionCardVariants}>
        <SinStreakCard streak={streak} />
      </motion.div>

      {isHard ? (
        <motion.div variants={sectionCardVariants}>
          <SinWeeklyRewardsCard
            rewards={sinWeeklyRewards}
            milestone={sinNextMilestone}
          />
        </motion.div>
      ) : null}

      <motion.div variants={sectionCardVariants}>
        <SinMonthlyChartCard
          monthlyData={monthlyData}
          isHardToResolve={isHard}
        />
      </motion.div>

      <motion.div
        variants={sectionCardVariants}
        className="grid grid-cols-1 gap-4 sm:grid-cols-2"
      >
        <Card className="border-border/70 bg-card/90 py-5">
          <CardHeader className="gap-1">
            <div className="flex items-center gap-2 text-xs font-medium text-muted-foreground">
              <History className="size-4 text-primary" />
              Registros no histórico
            </div>
            <CardTitle className="text-2xl">{historicEntries.length}</CardTitle>
          </CardHeader>
        </Card>

        <Card className="border-border/70 bg-card/90 py-5">
          <CardHeader className="gap-1">
            <div className="flex items-center gap-2 text-xs font-medium text-muted-foreground">
              <CalendarClock className="size-4 text-primary" />
              Total de ocorrências
            </div>
            <CardTitle className="text-2xl">{totalOccurrences}</CardTitle>
          </CardHeader>
        </Card>
      </motion.div>

      <motion.div variants={sectionCardVariants}>
        <Card className="border-border/70 bg-card/90">
          <CardHeader>
            <CardTitle className="text-lg">Histórico de registros</CardTitle>
            <CardDescription>
              Ocorrências vinculadas a este pecado em seus exames de
              consciência.
            </CardDescription>
          </CardHeader>
          <CardContent>
            {historicEntries.length === 0 ? (
              <p className="text-sm text-muted-foreground">
                Ainda não há registros no histórico para este pecado.
              </p>
            ) : (
              <div className="flex flex-col gap-2.5">
                {historicEntries.map((entry) => {
                  const formattedDate = new Intl.DateTimeFormat("pt-BR", {
                    dateStyle: "medium",
                    timeStyle: "short",
                  }).format(entry.getDateTime());

                  const description = entry.getDescription().trim();

                  return (
                    <div
                      key={entry.getId()}
                      className="flex flex-col gap-2 rounded-xl border border-border/70 bg-muted/20 px-4 py-3 text-sm"
                    >
                      <div className="flex items-center justify-between gap-3">
                        <span className="text-foreground">{formattedDate}</span>
                        <Badge variant="secondary">
                          {entry.getQuantTimes()}{" "}
                          {entry.getQuantTimes() === 1 ? "vez" : "vezes"}
                        </Badge>
                      </div>
                      {description ? (
                        <p className="text-xs leading-relaxed whitespace-pre-wrap text-muted-foreground">
                          {description}
                        </p>
                      ) : null}
                    </div>
                  );
                })}
              </div>
            )}
          </CardContent>
        </Card>
      </motion.div>

      <SinFormDialog
        open={isEditOpen}
        onOpenChange={setIsEditOpen}
        existingSins={sins}
        sinToEdit={sin}
        onSubmitSin={updateSin}
      />

      <DeleteSinAlertDialog
        sinToDelete={sinToDelete}
        onOpenChange={(isOpen) => {
          if (!isOpen) {
            setSinToDelete(null);
          }
        }}
        onConfirmDelete={deleteCurrentSin}
      />
    </motion.section>
  );
}
