import { useMemo, useState } from "react";
import { useRouter } from "next/router";
import { motion } from "motion/react";
import {
  ArrowRight,
  BookOpenCheck,
  CalendarDays,
  CalendarPlus,
  CheckCircle2,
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
import { collectExameSinRecords } from "@/utils/funcs/exames/collectExameSinRecords";
import { findExameByDate } from "@/utils/funcs/exames/findExameByDate";
import { findTodayExame } from "@/utils/funcs/exames/findTodayExame";
import { formatExameDate } from "@/utils/funcs/exames/formatExameDate";
import { isPastCalendarDay } from "@/utils/funcs/exames/isPastCalendarDay";
import { sortExamesByDateDesc } from "@/utils/funcs/exames/sortExamesByDateDesc";
import { syncSaveObjectRewards } from "@/utils/funcs/rewards/syncSaveObjectRewards";
import { ExameDeConsciencia } from "@/utils/objects/ExameDeConsciencia";
import { CreatePastExameDialog } from "./CreatePastExameDialog";
import { ExameHistoryCard } from "./ExameHistoryCard";

export function ExameSection() {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const saveObject = useAppSelector((state) => state.saveObject.saveObject);
  const exames = saveObject.getExamesDeConsciencia();
  const sins = saveObject.getSins();
  const [isPastExameDialogOpen, setIsPastExameDialogOpen] = useState(false);

  const todayExame = useMemo(() => findTodayExame(exames), [exames]);
  const sortedExames = useMemo(() => sortExamesByDateDesc(exames), [exames]);
  const formattedToday = formatExameDate(new Date());

  function openOrCreateExameForDate(targetDate: Date) {
    const existingExame = findExameByDate(exames, targetDate);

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
      0,
    );
    const targetId = newExame.getId();

    dispatch(
      setData((actual) => {
        const existingInStore = findExameByDate(
          actual.getExamesDeConsciencia(),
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
          Exame de Consciências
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
            {sortedExames.map((exame) => {
              const exameRecords = collectExameSinRecords(exame.getId(), sins);
              const totalOccurrences = exameRecords.reduce(
                (sum, record) => sum + record.historic.getQuantTimes(),
                0,
              );

              return (
                <ExameHistoryCard
                  key={exame.getId()}
                  exame={exame}
                  sinsCount={exameRecords.length}
                  occurrencesCount={totalOccurrences}
                />
              );
            })}
          </div>
        )}
      </motion.div>
      <CreatePastExameDialog
        open={isPastExameDialogOpen}
        onOpenChange={setIsPastExameDialogOpen}
        exames={exames}
        onConfirmDate={openOrCreateExameForDate}
      />
    </motion.section>
  );
}
