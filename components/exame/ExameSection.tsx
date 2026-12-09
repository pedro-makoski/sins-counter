import { useCallback, useMemo, useRef, useState } from "react";
import { useRouter } from "next/router";
import { motion } from "motion/react";
import {
  ArrowRight,
  BookOpenCheck,
  CalendarDays,
  CalendarPlus,
  CheckCircle2,
  ScrollText,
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
import {
  sectionCardVariants,
  sectionContentVariants,
} from "@/components/menu/menuMotion";
import { setData } from "@/lib/store/saveObjectSlice";
import { useAppDispatch } from "@/lib/store/useAppDispatch";
import { useAppSelector } from "@/lib/store/useAppSelector";
import { buildConfessionReport } from "@/utils/funcs/exames/buildConfessionReport";
import type { BlipRect } from "@/utils/funcs/blip/createBlipDustParticles";
import { collectExameSinRecords } from "@/utils/funcs/exames/collectExameSinRecords";
import { downloadConfessionReportTxt } from "@/utils/funcs/exames/downloadConfessionReportTxt";
import { expireActiveExames } from "@/utils/funcs/exames/expireActiveExames";
import { filterActiveExames } from "@/utils/funcs/exames/filterActiveExames";
import { findExameByDate } from "@/utils/funcs/exames/findExameByDate";
import { findTodayExame } from "@/utils/funcs/exames/findTodayExame";
import { formatExameDate } from "@/utils/funcs/exames/formatExameDate";
import { isPastCalendarDay } from "@/utils/funcs/exames/isPastCalendarDay";
import { sortExamesByDateDesc } from "@/utils/funcs/exames/sortExamesByDateDesc";
import { syncSaveObjectRewards } from "@/utils/funcs/rewards/syncSaveObjectRewards";
import { ExameDeConsciencia } from "@/utils/objects/ExameDeConsciencia";
import { ConfessionPreparationDialog } from "./ConfessionPreparationDialog";
import { CreatePastExameDialog } from "./CreatePastExameDialog";
import { ExameBlipOverlay } from "./ExameBlipOverlay";
import { ExameHistoryCard } from "./ExameHistoryCard";

export function ExameSection() {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const saveObject = useAppSelector((state) => state.saveObject.saveObject);
  const exames = saveObject.getExamesDeConsciencia();
  const sins = saveObject.getSins();
  const [isPastExameDialogOpen, setIsPastExameDialogOpen] = useState(false);
  const [isConfessionDialogOpen, setIsConfessionDialogOpen] = useState(false);
  const [isDissolvingExames, setIsDissolvingExames] = useState(false);
  const [dissolveRects, setDissolveRects] = useState<BlipRect[]>([]);
  const cardElementsRef = useRef<Map<string, HTMLDivElement>>(new Map());

  const activeExames = useMemo(() => filterActiveExames(exames), [exames]);
  const todayExame = useMemo(
    () => findTodayExame(activeExames),
    [activeExames],
  );
  const sortedExames = useMemo(
    () => sortExamesByDateDesc(activeExames),
    [activeExames],
  );
  const confessionReport = useMemo(
    () => buildConfessionReport(activeExames, sins),
    [activeExames, sins],
  );
  const formattedToday = formatExameDate(new Date());

  function openOrCreateExameForDate(targetDate: Date) {
    const existingExame = findExameByDate(activeExames, targetDate);

    if (existingExame) {
      void router.push(`/exame/${encodeURIComponent(existingExame.getId())}`);
      return;
    }

    const isPastDay = isPastCalendarDay(targetDate);
    const newExame = new ExameDeConsciencia(
      targetDate,
      [],
      "",
      undefined,
      isPastDay,
      false,
      0,
    );
    const targetId = newExame.getId();

    dispatch(
      setData((actual) => {
        const existingInStore = findExameByDate(
          filterActiveExames(actual.getExamesDeConsciencia()),
          targetDate,
        );
        if (existingInStore) {
          return;
        }
        actual.setExamesDeConsciencia([
          newExame,
          ...actual.getExamesDeConsciencia(),
        ]);
        syncSaveObjectRewards(actual);
      }),
    );

    void router.push(`/exame/${encodeURIComponent(targetId)}`);
  }

  function openOrCreateTodayExame() {
    openOrCreateExameForDate(new Date());
  }

  function downloadConfessionReport() {
    downloadConfessionReportTxt(confessionReport);
  }

  function registerExameCardElement(
    exameId: string,
    element: HTMLDivElement | null,
  ) {
    if (element) {
      cardElementsRef.current.set(exameId, element);
      return;
    }

    cardElementsRef.current.delete(exameId);
  }

  function collectVisibleExameRects(): BlipRect[] {
    if (typeof window === "undefined") {
      return [];
    }

    const rects: BlipRect[] = [];

    sortedExames.forEach((exame, index) => {
      const element = cardElementsRef.current.get(exame.getId());

      if (!element) {
        return;
      }

      const rect = element.getBoundingClientRect();

      if (
        rect.width > 0 &&
        rect.height > 0 &&
        rect.bottom > 0 &&
        rect.top < window.innerHeight
      ) {
        rects.push({
          left: rect.left,
          top: rect.top,
          width: rect.width,
          height: rect.height,
          delayMs: Math.min(index * 90, 450),
        });
      }
    });

    return rects;
  }

  const finalizeConfessionExpiration = useCallback(() => {
    dispatch(
      setData((actual) => {
        expireActiveExames(actual.getExamesDeConsciencia());
      }),
    );
    setIsDissolvingExames(false);
    setDissolveRects([]);
  }, [dispatch]);

  function completeConfession() {
    setIsConfessionDialogOpen(false);

    if (isDissolvingExames) {
      return;
    }

    const rects = collectVisibleExameRects();

    if (rects.length === 0) {
      finalizeConfessionExpiration();
      return;
    }

    setDissolveRects(rects);
    setIsDissolvingExames(true);
  }

  return (
    <motion.section
      key="section-exame"
      variants={sectionContentVariants}
      initial="hidden"
      animate="visible"
      className="flex flex-col gap-6"
    >
      <motion.div
        variants={sectionCardVariants}
        className="flex flex-col gap-1.5"
      >
        <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">
          Exame de consciência
        </h1>
        <p className="max-w-2xl text-sm text-muted-foreground sm:text-base">
          Reserve um momento de reflexão diária, registre os pecados do dia e
          escreva seus propósitos de melhoria.
        </p>
      </motion.div>

      <motion.div variants={sectionCardVariants}>
        <Card className="border-border/70 bg-card/90">
          <CardHeader className="gap-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex size-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <BookOpenCheck className="size-5" />
              </div>
              <Badge variant={todayExame ? "secondary" : "default"}>
                {todayExame ? "Exame de hoje criado" : formattedToday}
              </Badge>
            </div>
            <CardTitle className="text-xl">
              {todayExame
                ? "Continuar exame de hoje"
                : "Fazer exame de consciência de hoje"}
            </CardTitle>
            <CardDescription>
              {todayExame
                ? `Você já iniciou o exame de ${formattedToday}. Acesse o registro existente para adicionar pecados ou atualizar sua reflexão.`
                : `Crie o exame de consciência para ${formattedToday} para registrar os pecados do dia e sua reflexão em Markdown.`}
            </CardDescription>
          </CardHeader>
          <CardContent className="flex flex-wrap items-center gap-3">
            <Button
              type="button"
              size="lg"
              onClick={openOrCreateTodayExame}
              className="w-full sm:w-auto"
            >
              {todayExame ? (
                <>
                  <CheckCircle2 className="size-4" />
                  Acessar exame de hoje
                  <ArrowRight className="size-4" />
                </>
              ) : (
                <>
                  <CalendarPlus className="size-4" />
                  Iniciar exame de hoje
                </>
              )}
            </Button>

            <Button
              type="button"
              size="lg"
              variant="outline"
              onClick={() => setIsPastExameDialogOpen(true)}
              className="w-full sm:w-auto"
            >
              <CalendarDays className="size-4" />
              Registrar dia anterior
            </Button>

            <Button
              type="button"
              size="lg"
              variant="secondary"
              disabled={isDissolvingExames}
              onClick={() => setIsConfessionDialogOpen(true)}
              className="w-full sm:w-auto"
            >
              <ScrollText className="size-4" />
              Preparar para a confissão
            </Button>
          </CardContent>
        </Card>
      </motion.div>

      <motion.div
        variants={sectionCardVariants}
        className="flex flex-col gap-3"
      >
        <div className="flex items-center justify-between gap-2">
          <h2 className="text-base font-semibold tracking-tight text-foreground">
            Histórico de exames
          </h2>
          <Badge variant="outline">
            {sortedExames.length}{" "}
            {sortedExames.length === 1 ? "exame" : "exames"}
          </Badge>
        </div>

        {sortedExames.length === 0 ? (
          <Card className="border-dashed border-border/80 bg-card/60">
            <CardContent className="py-8 text-center">
              <p className="text-sm text-muted-foreground">
                Nenhum exame registrado até o momento. Clique no botão acima
                para iniciar o exame de hoje.
              </p>
            </CardContent>
          </Card>
        ) : (
          <div className="flex flex-col gap-3">
            {sortedExames.map((exame, index) => {
              const exameRecords = collectExameSinRecords(exame.getId(), sins);
              const totalOccurrences = exameRecords.reduce(
                (sum, record) => sum + record.historic.getQuantTimes(),
                0,
              );

              return (
                <div
                  key={exame.getId()}
                  ref={(element) =>
                    registerExameCardElement(exame.getId(), element)
                  }
                >
                  <ExameHistoryCard
                    exame={exame}
                    sinsCount={exameRecords.length}
                    occurrencesCount={totalOccurrences}
                    isDissolving={isDissolvingExames}
                    dissolveDelaySeconds={Math.min(index * 0.09, 0.45)}
                  />
                </div>
              );
            })}
          </div>
        )}
      </motion.div>
      <CreatePastExameDialog
        open={isPastExameDialogOpen}
        onOpenChange={setIsPastExameDialogOpen}
        exames={activeExames}
        onConfirmDate={openOrCreateExameForDate}
      />
      <ConfessionPreparationDialog
        open={isConfessionDialogOpen}
        onOpenChange={setIsConfessionDialogOpen}
        report={confessionReport}
        onDownload={downloadConfessionReport}
        onConfess={completeConfession}
      />
      <ExameBlipOverlay
        active={isDissolvingExames}
        rects={dissolveRects}
        onComplete={finalizeConfessionExpiration}
      />
    </motion.section>
  );
}
