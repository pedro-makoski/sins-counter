import { useMemo, useState } from "react";
import { CalendarDays, ChevronLeft, ChevronRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Separator } from "@/components/ui/separator";
import { buildCalendarMonthDays } from "@/utils/funcs/exames/buildCalendarMonthDays";
import { findExameByDate } from "@/utils/funcs/exames/findExameByDate";
import { formatExameDate } from "@/utils/funcs/exames/formatExameDate";
import { isSameCalendarDay } from "@/utils/funcs/exames/isSameCalendarDay";
import type { ExameDeConsciencia } from "@/utils/objects/ExameDeConsciencia";

interface CreatePastExameDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  exames: ExameDeConsciencia[];
  onConfirmDate: (selectedDate: Date) => void;
}

const WEEKDAY_LABELS = ["Dom", "Seg", "Ter", "Qua", "Qui", "Sex", "Sáb"];

function getYesterdayDate(): Date {
  const now = new Date();
  return new Date(
    now.getFullYear(),
    now.getMonth(),
    now.getDate() - 1,
    12,
    0,
    0,
    0,
  );
}

function getDaysAgoDate(daysAgo: number): Date {
  const now = new Date();
  return new Date(
    now.getFullYear(),
    now.getMonth(),
    now.getDate() - daysAgo,
    12,
    0,
    0,
    0,
  );
}

function formatMonthTitle(year: number, monthIndex: number): string {
  const raw = new Intl.DateTimeFormat("pt-BR", {
    month: "long",
    year: "numeric",
  }).format(new Date(year, monthIndex, 1));

  return raw.charAt(0).toUpperCase() + raw.slice(1);
}

interface PastExameCalendarBodyProps {
  exames: ExameDeConsciencia[];
  onConfirmDate: (selectedDate: Date) => void;
  onClose: () => void;
}

function PastExameCalendarBody({
  exames,
  onConfirmDate,
  onClose,
}: PastExameCalendarBodyProps) {
  const yesterday = useMemo(() => getYesterdayDate(), []);
  const [selectedDate, setSelectedDate] = useState<Date>(yesterday);
  const [viewYear, setViewYear] = useState<number>(yesterday.getFullYear());
  const [viewMonth, setViewMonth] = useState<number>(yesterday.getMonth());

  const today = useMemo(() => new Date(), []);
  const canGoNextMonth =
    viewYear < today.getFullYear() ||
    (viewYear === today.getFullYear() && viewMonth < today.getMonth());

  const calendarCells = useMemo(
    () => buildCalendarMonthDays(viewYear, viewMonth, today),
    [today, viewMonth, viewYear],
  );

  const existingExameForSelected = useMemo(
    () => findExameByDate(exames, selectedDate),
    [exames, selectedDate],
  );

  function goToPreviousMonth() {
    if (viewMonth === 0) {
      setViewYear((current) => current - 1);
      setViewMonth(11);
      return;
    }
    setViewMonth((current) => current - 1);
  }

  function goToNextMonth() {
    if (!canGoNextMonth) {
      return;
    }
    if (viewMonth === 11) {
      setViewYear((current) => current + 1);
      setViewMonth(0);
      return;
    }
    setViewMonth((current) => current + 1);
  }

  function selectDate(date: Date) {
    setSelectedDate(date);
    setViewYear(date.getFullYear());
    setViewMonth(date.getMonth());
  }

  function confirmSelection() {
    onConfirmDate(selectedDate);
    onClose();
  }

  const quickShortcuts = [
    { label: "Ontem", date: getDaysAgoDate(1) },
    { label: "Anteontem", date: getDaysAgoDate(2) },
    { label: "3 dias atrás", date: getDaysAgoDate(3) },
  ];

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center gap-1.5">
        {quickShortcuts.map((shortcut) => {
          const isActive = isSameCalendarDay(selectedDate, shortcut.date);

          return (
            <Button
              key={shortcut.label}
              type="button"
              size="xs"
              variant={isActive ? "default" : "outline"}
              onClick={() => selectDate(shortcut.date)}
            >
              {shortcut.label}
            </Button>
          );
        })}
      </div>

      <div className="rounded-xl border border-border/80 bg-muted/15 p-3.5">
        <div className="mb-3 flex items-center justify-between gap-2">
          <Button
            type="button"
            variant="ghost"
            size="icon-sm"
            onClick={goToPreviousMonth}
            aria-label="Mês anterior"
          >
            <ChevronLeft className="size-4" />
          </Button>
          <span className="text-sm font-semibold text-foreground">
            {formatMonthTitle(viewYear, viewMonth)}
          </span>
          <Button
            type="button"
            variant="ghost"
            size="icon-sm"
            onClick={goToNextMonth}
            disabled={!canGoNextMonth}
            aria-label="Próximo mês"
          >
            <ChevronRight className="size-4" />
          </Button>
        </div>

        <div className="mb-1.5 grid grid-cols-7 text-center">
          {WEEKDAY_LABELS.map((weekday) => (
            <span
              key={weekday}
              className="py-1 text-[11px] font-medium text-muted-foreground"
            >
              {weekday}
            </span>
          ))}
        </div>

        <div className="grid grid-cols-7 gap-1">
          {calendarCells.map((cell) => {
            const isSelected = isSameCalendarDay(selectedDate, cell.date);
            const hasExame = Boolean(findExameByDate(exames, cell.date));
            const isDisabled = cell.isFuture;

            return (
              <button
                key={cell.key}
                type="button"
                disabled={isDisabled}
                onClick={() => selectDate(cell.date)}
                data-selected={isSelected}
                className="relative flex h-9 cursor-pointer flex-col items-center justify-center rounded-lg text-xs font-medium transition-colors hover:bg-accent focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-30 data-[selected=true]:bg-primary data-[selected=true]:text-primary-foreground"
              >
                <span
                  className={
                    !cell.isCurrentMonth && !isSelected
                      ? "text-muted-foreground/60"
                      : ""
                  }
                >
                  {cell.dayNumber}
                </span>
                {hasExame ? (
                  <span
                    className={
                      isSelected
                        ? "mt-0.5 size-1 rounded-full bg-primary-foreground"
                        : "mt-0.5 size-1 rounded-full bg-primary"
                    }
                  />
                ) : null}
              </button>
            );
          })}
        </div>
      </div>

      <Separator />

      <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-border/70 bg-muted/20 px-3.5 py-2.5 text-xs">
        <div className="flex items-center gap-2">
          <CalendarDays className="size-4 text-primary" />
          <span className="font-medium text-foreground">
            {formatExameDate(selectedDate)}
          </span>
        </div>
        <Badge variant={existingExameForSelected ? "secondary" : "outline"}>
          {existingExameForSelected ? "Já possui exame" : "Novo exame"}
        </Badge>
      </div>

      <DialogFooter>
        <DialogClose render={<Button type="button" variant="outline" />}>
          Cancelar
        </DialogClose>
        <Button type="button" onClick={confirmSelection}>
          {existingExameForSelected
            ? "Acessar exame deste dia"
            : "Criar exame deste dia"}
        </Button>
      </DialogFooter>
    </div>
  );
}

export function CreatePastExameDialog({
  open,
  onOpenChange,
  exames,
  onConfirmDate,
}: CreatePastExameDialogProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Exame de dia anterior</DialogTitle>
          <DialogDescription>
            Escolha uma data anterior para criar um novo exame ou acessar um
            exame já registrado.
          </DialogDescription>
        </DialogHeader>

        {open ? (
          <PastExameCalendarBody
            exames={exames}
            onConfirmDate={onConfirmDate}
            onClose={() => onOpenChange(false)}
          />
        ) : null}
      </DialogContent>
    </Dialog>
  );
}
