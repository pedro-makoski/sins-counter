import { useMemo, useState } from "react";
import Link from "next/link";
import { motion } from "motion/react";
import {
  AlertTriangle,
  ArrowLeft,
  BookOpenCheck,
  Calendar,
} from "lucide-react";
import { cn } from "cn";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  sectionCardVariants,
  sectionContentVariants,
} from "@/components/menu/menuMotion";
import { setData } from "@/lib/store/saveObjectSlice";
import { useAppDispatch } from "@/lib/store/useAppDispatch";
import { useAppSelector } from "@/lib/store/useAppSelector";
import { collectExameSinRecords } from "@/utils/funcs/exames/collectExameSinRecords";
import { findExameById } from "@/utils/funcs/exames/findExameById";
import { formatExameDate } from "@/utils/funcs/exames/formatExameDate";
import { isPastCalendarDay } from "@/utils/funcs/exames/isPastCalendarDay";
import { isSameCalendarDay } from "@/utils/funcs/exames/isSameCalendarDay";
import {
  evaluateRewardsProgress,
  type ExameRewardBreakdown,
} from "@/utils/funcs/rewards/evaluateRewardsProgress";
import { previewExameConclusion } from "@/utils/funcs/rewards/previewExameConclusion";
import { syncSaveObjectRewards } from "@/utils/funcs/rewards/syncSaveObjectRewards";
import { Hisotric } from "@/utils/objects/Historic";
import { AddSinToExameDialog } from "./AddSinToExameDialog";
import { ExameConclusionCard } from "./ExameConclusionCard";
import { ExameMarkdownReflectionCard } from "./ExameMarkdownReflectionCard";
import { ExameRewardDialog } from "./ExameRewardDialog";
import { ExameSinsListCard } from "./ExameSinsListCard";

interface ExameDetailSectionProps {
  exameId: string;
}

export function ExameDetailSection({ exameId }: ExameDetailSectionProps) {
  const dispatch = useAppDispatch();
  const saveObject = useAppSelector((state) => state.saveObject.saveObject);
  const exames = saveObject.getExamesDeConsciencia();
  const sins = saveObject.getSins();
  const exame = findExameById(exames, exameId);

  const [isAddSinOpen, setIsAddSinOpen] = useState(false);
  const [rewardDialogBreakdown, setRewardDialogBreakdown] =
    useState<ExameRewardBreakdown | null>(null);

  const records = useMemo(
    () => (exame ? collectExameSinRecords(exame.getId(), sins) : []),
    [exame, sins],
  );

  const recordedSinIds = useMemo(
    () => new Set(records.map((record) => record.sin.getId())),
    [records],
  );

  const totalHardSinsCount = useMemo(
    () => sins.filter((sin) => sin.getIsHardToResolve()).length,
    [sins],
  );

  const isExameConcluded = exame
    ? exame.getConcluded() || isPastCalendarDay(exame.getDia())
    : false;

  const activeBreakdown = useMemo(() => {
    if (!exame) {
      return null;
    }

    if (isExameConcluded) {
      const summary = evaluateRewardsProgress(exames, sins);
      return (
        summary.exameBreakdownById[exame.getId()] ?? {
          exameId: exame.getId(),
          avoidedHardSins: [],
          dailyXp: 0,
          weeklyRewards: [],
          weeklyBonusXp: 0,
          totalXp: 0,
        }
      );
    }

    return previewExameConclusion(exame, exames, sins);
  }, [exame, exames, isExameConcluded, sins]);

  if (!exame) {
    return (
      <motion.section
        key="section-exame-not-found"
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
            <CardTitle className="text-xl">Exame não encontrado</CardTitle>
            <CardDescription className="max-w-md">
              O exame de consciência solicitado não existe ou foi removido.
            </CardDescription>
          </CardHeader>
          <CardContent className="flex justify-center">
            <Link
              href="/exame"
              className={buttonVariants({ variant: "default" })}
            >
              <ArrowLeft className="size-4" />
              Voltar para Exames
            </Link>
          </CardContent>
        </Card>
      </motion.section>
    );
  }

  const isToday = isSameCalendarDay(exame.getDia(), new Date());
  const formattedDate = formatExameDate(exame.getDia());

  function addSinRecord(sinId: string, quantity: number, description: string) {
    dispatch(
      setData((actual) => {
        const currentExame = findExameById(
          actual.getExamesDeConsciencia(),
          exameId,
        );
        const targetSin = actual
          .getSins()
          .find((item) => item.getId() === sinId);

        if (!currentExame || !targetSin) {
          return;
        }

        const existingHistoric = targetSin
          .getHistoric()
          .find((entry) => entry.getExameDeConscienciaId() === exameId);

        if (existingHistoric) {
          existingHistoric.setQuantTimes(
            existingHistoric.getQuantTimes() + quantity,
          );
          if (description) {
            const currentDescription = existingHistoric.getDescription().trim();
            existingHistoric.setDescription(
              currentDescription
                ? `${currentDescription}\n${description}`
                : description,
            );
          }
          if (
            !currentExame.getHistoricsId().includes(existingHistoric.getId())
          ) {
            currentExame.setHistoricsId([
              ...currentExame.getHistoricsId(),
              existingHistoric.getId(),
            ]);
          }
          syncSaveObjectRewards(actual);
          return;
        }

        const newHistoric = new Hisotric(
          currentExame.getDia(),
          currentExame.getId(),
          [],
          quantity,
          description,
        );

        targetSin.setHistoric([newHistoric, ...targetSin.getHistoric()]);
        currentExame.setHistoricsId([
          ...currentExame.getHistoricsId(),
          newHistoric.getId(),
        ]);
        syncSaveObjectRewards(actual);
      }),
    );
  }

  function updateRecordDescription(
    sinId: string,
    historicId: string,
    nextDescription: string,
  ) {
    dispatch(
      setData((actual) => {
        const targetSin = actual
          .getSins()
          .find((item) => item.getId() === sinId);
        if (!targetSin) {
          return;
        }

        const targetHistoric = targetSin
          .getHistoric()
          .find((entry) => entry.getId() === historicId);
        if (targetHistoric) {
          targetHistoric.setDescription(nextDescription);
        }
      }),
    );
  }

  function updateRecordQuantity(
    sinId: string,
    historicId: string,
    nextQuantity: number,
  ) {
    dispatch(
      setData((actual) => {
        const targetSin = actual
          .getSins()
          .find((item) => item.getId() === sinId);
        if (!targetSin) {
          return;
        }

        const targetHistoric = targetSin
          .getHistoric()
          .find((entry) => entry.getId() === historicId);
        if (targetHistoric) {
          targetHistoric.setQuantTimes(nextQuantity);
          syncSaveObjectRewards(actual);
        }
      }),
    );
  }

  function removeRecord(sinId: string, historicId: string) {
    dispatch(
      setData((actual) => {
        const targetSin = actual
          .getSins()
          .find((item) => item.getId() === sinId);
        if (targetSin) {
          targetSin.setHistoric(
            targetSin
              .getHistoric()
              .filter((entry) => entry.getId() !== historicId),
          );
        }

        const currentExame = findExameById(
          actual.getExamesDeConsciencia(),
          exameId,
        );
        if (currentExame) {
          currentExame.setHistoricsId(
            currentExame
              .getHistoricsId()
              .filter((itemId) => itemId !== historicId),
          );
        }
        syncSaveObjectRewards(actual);
      }),
    );
  }

  function concludeCurrentExame() {
    if (!exame || exame.getConcluded()) {
      return;
    }

    const expectedBreakdown = previewExameConclusion(exame, exames, sins);

    dispatch(
      setData((actual) => {
        const currentExame = findExameById(
          actual.getExamesDeConsciencia(),
          exameId,
        );
        if (!currentExame || currentExame.getConcluded()) {
          return;
        }

        currentExame.setConcluded(true);
        syncSaveObjectRewards(actual);
      }),
    );

    setRewardDialogBreakdown(expectedBreakdown);
  }

  function updateMotivationText(nextText: string) {
    dispatch(
      setData((actual) => {
        const currentExame = findExameById(
          actual.getExamesDeConsciencia(),
          exameId,
        );
        if (currentExame) {
          currentExame.setMotivationText(nextText);
        }
      }),
    );
  }

  return (
    <motion.section
      key={`section-exame-${exame.getId()}`}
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
          href="/exame"
          className={cn(
            buttonVariants({ variant: "ghost", size: "sm" }),
            "-ml-2 text-muted-foreground hover:text-foreground",
          )}
        >
          <ArrowLeft className="size-4" />
          Voltar para Exames
        </Link>
      </motion.div>

      <motion.div variants={sectionCardVariants}>
        <Card className="border-border/70 bg-card/90">
          <CardHeader>
            <div className="flex items-start gap-3.5">
              <div className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                <BookOpenCheck className="size-6" />
              </div>
              <div className="flex flex-col gap-1.5">
                <div className="flex flex-wrap items-center gap-2">
                  <CardTitle className="text-2xl sm:text-3xl">
                    Exame de Consciência
                  </CardTitle>
                  {isToday ? <Badge variant="default">Hoje</Badge> : null}
                  {isExameConcluded ? (
                    <Badge variant="secondary">Concluído</Badge>
                  ) : null}
                </div>
                <CardDescription className="inline-flex items-center gap-1.5">
                  <Calendar className="size-3.5" />
                  <span>{formattedDate}</span>
                </CardDescription>
              </div>
            </div>
          </CardHeader>
        </Card>
      </motion.div>

      {activeBreakdown ? (
        <motion.div variants={sectionCardVariants}>
          <ExameConclusionCard
            isConcluded={isExameConcluded}
            totalHardSinsCount={totalHardSinsCount}
            breakdown={activeBreakdown}
            onConcludeExame={concludeCurrentExame}
          />
        </motion.div>
      ) : null}

      <motion.div variants={sectionCardVariants}>
        <ExameSinsListCard
          records={records}
          onOpenAddDialog={() => setIsAddSinOpen(true)}
          onUpdateQuantity={updateRecordQuantity}
          onUpdateDescription={updateRecordDescription}
          onRemoveRecord={removeRecord}
        />
      </motion.div>

      <motion.div variants={sectionCardVariants}>
        <ExameMarkdownReflectionCard
          value={exame.getMotivationText()}
          onSaveValue={updateMotivationText}
        />
      </motion.div>

      <AddSinToExameDialog
        open={isAddSinOpen}
        onOpenChange={setIsAddSinOpen}
        sins={sins}
        recordedSinIds={recordedSinIds}
        onAddSinRecord={addSinRecord}
      />

      <ExameRewardDialog
        open={rewardDialogBreakdown !== null}
        onOpenChange={(isOpen) => {
          if (!isOpen) {
            setRewardDialogBreakdown(null);
          }
        }}
        breakdown={rewardDialogBreakdown}
        totalUserXp={saveObject.getMe().getXp()}
      />
    </motion.section>
  );
}
