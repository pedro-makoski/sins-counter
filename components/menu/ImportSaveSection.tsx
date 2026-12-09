import { useRef, useState, type ChangeEvent, type DragEvent } from "react";
import { AnimatePresence, motion } from "motion/react";
import { AlertCircle, CheckCircle2, FileJson, Upload } from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { setData } from "@/lib/store/saveObjectSlice";
import { useAppDispatch } from "@/lib/store/useAppDispatch";
import { syncSaveObjectRewards } from "@/utils/funcs/rewards/syncSaveObjectRewards";
import { parseSaveObjectJson } from "@/utils/funcs/saveTransfer/parseSaveObjectJson";
import { readTextFile } from "@/utils/funcs/saveTransfer/readTextFile";
import { sectionCardVariants } from "./menuMotion";

type ImportFeedback =
  | { kind: "idle" }
  | { kind: "success"; message: string }
  | { kind: "error"; message: string };

export function ImportSaveSection() {
  const dispatch = useAppDispatch();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [isImporting, setIsImporting] = useState(false);
  const [feedback, setFeedback] = useState<ImportFeedback>({ kind: "idle" });

  async function importFile(file: File | null) {
    if (!file || isImporting) {
      return;
    }

    setIsImporting(true);
    setFeedback({ kind: "idle" });

    try {
      const rawContent = await readTextFile(file);
      const result = parseSaveObjectJson(rawContent);

      if (!result.ok) {
        setFeedback({ kind: "error", message: result.error });
        return;
      }

      dispatch(
        setData((actual) => {
          actual.setData(result.data);
          syncSaveObjectRewards(actual);
        }),
      );

      setFeedback({
        kind: "success",
        message: `Arquivo "${file.name}" importado e salvo com sucesso.`,
      });
    } catch {
      setFeedback({
        kind: "error",
        message: "Não foi possível ler o arquivo selecionado.",
      });
    } finally {
      setIsImporting(false);

      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }
    }
  }

  function handleFileInputChange(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0] ?? null;
    void importFile(file);
  }

  function handleDragOver(event: DragEvent<HTMLDivElement>) {
    event.preventDefault();
    if (!isImporting) {
      setIsDragging(true);
    }
  }

  function handleDragLeave(event: DragEvent<HTMLDivElement>) {
    event.preventDefault();
    setIsDragging(false);
  }

  function handleDrop(event: DragEvent<HTMLDivElement>) {
    event.preventDefault();
    setIsDragging(false);
    const file = event.dataTransfer.files?.[0] ?? null;
    void importFile(file);
  }

  function handleTriggerFilePicker() {
    if (!isImporting) {
      fileInputRef.current?.click();
    }
  }

  return (
    <motion.section
      variants={sectionCardVariants}
      aria-labelledby="import-section-title"
    >
      <Card className="border-border/70 bg-card/90">
        <CardHeader>
          <div className="mb-2 flex size-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
            <Upload className="size-5" />
          </div>
          <CardTitle id="import-section-title" className="text-xl">
            Importar Dados
          </CardTitle>
          <CardDescription>
            Envie um arquivo JSON contendo exatamente o objeto de salvamento
            para substituir imediatamente os dados armazenados localmente.
          </CardDescription>
        </CardHeader>

        <CardContent className="flex flex-col gap-4">
          <input
            ref={fileInputRef}
            type="file"
            accept=".json,application/json"
            disabled={isImporting}
            onChange={handleFileInputChange}
            className="hidden"
            aria-label="Selecionar arquivo JSON para importar"
          />

          <div
            role="button"
            tabIndex={0}
            aria-disabled={isImporting}
            onClick={handleTriggerFilePicker}
            onKeyDown={(event) => {
              if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                handleTriggerFilePicker();
              }
            }}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
            className={`flex flex-col items-center justify-center gap-3 rounded-xl border-2 border-dashed px-4 py-8 text-center transition-colors outline-none focus-visible:ring-2 focus-visible:ring-ring ${
              isImporting
                ? "cursor-wait border-border/60 bg-muted/40 opacity-70"
                : isDragging
                  ? "cursor-pointer border-primary bg-primary/5"
                  : "cursor-pointer border-border/80 bg-muted/30 hover:border-primary/50 hover:bg-muted/50"
            }`}
          >
            <div className="flex size-12 items-center justify-center rounded-full bg-background text-primary shadow-xs">
              <FileJson className="size-6" />
            </div>

            <div className="flex flex-col gap-1">
              <p className="text-sm font-medium text-foreground">
                {isImporting
                  ? "Importando arquivo JSON..."
                  : "Clique para escolher um arquivo JSON ou arraste aqui"}
              </p>
              <p className="text-xs text-muted-foreground">
                A importação acontece automaticamente após o envio do arquivo
                .json
              </p>
            </div>
          </div>

          <AnimatePresence mode="wait">
            {feedback.kind !== "idle" ? (
              <motion.div
                key={feedback.kind + feedback.message}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.2 }}
                role="status"
                className={`flex items-start gap-2.5 rounded-xl border px-4 py-3 text-sm ${
                  feedback.kind === "success"
                    ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300"
                    : "border-destructive/30 bg-destructive/10 text-destructive"
                }`}
              >
                {feedback.kind === "success" ? (
                  <CheckCircle2 className="mt-0.5 size-4 shrink-0" />
                ) : (
                  <AlertCircle className="mt-0.5 size-4 shrink-0" />
                )}
                <span>{feedback.message}</span>
              </motion.div>
            ) : null}
          </AnimatePresence>
        </CardContent>
      </Card>
    </motion.section>
  );
}
