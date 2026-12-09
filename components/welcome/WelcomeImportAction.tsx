import { useRef, useState, type ChangeEvent } from "react";
import { AnimatePresence, motion } from "motion/react";
import { AlertCircle, Upload } from "lucide-react";
import { Button } from "@/components/ui/button";
import { parseSaveObjectJson } from "@/utils/funcs/saveTransfer/parseSaveObjectJson";
import { readTextFile } from "@/utils/funcs/saveTransfer/readTextFile";
import type { Data } from "@/utils/objects/SaveObject";
import {
  errorVariants,
  itemVariants,
  SPRING_TRANSITION,
} from "./welcomeMotion";

interface WelcomeImportActionProps {
  onImport: (data: Data) => void;
}

export function WelcomeImportAction({ onImport }: WelcomeImportActionProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isImporting, setIsImporting] = useState(false);
  const [error, setError] = useState("");

  function handleTriggerFilePicker() {
    if (!isImporting) {
      fileInputRef.current?.click();
    }
  }

  async function handleFileChange(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0] ?? null;

    if (!file || isImporting) {
      return;
    }

    setIsImporting(true);
    setError("");

    try {
      const rawContent = await readTextFile(file);
      const result = parseSaveObjectJson(rawContent);

      if (!result.ok) {
        setError(result.error);
        return;
      }

      onImport(result.data);
    } catch {
      setError("Não foi possível ler o arquivo selecionado.");
    } finally {
      setIsImporting(false);

      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }
    }
  }

  return (
    <motion.div variants={itemVariants} className="mt-5 flex flex-col gap-3">
      <div className="flex items-center gap-3">
        <div className="h-px flex-1 bg-border/70" />
        <span className="text-xs font-medium text-muted-foreground uppercase">
          ou
        </span>
        <div className="h-px flex-1 bg-border/70" />
      </div>

      <input
        ref={fileInputRef}
        type="file"
        accept=".json,application/json"
        disabled={isImporting}
        onChange={(event) => void handleFileChange(event)}
        className="hidden"
        aria-label="Selecionar arquivo JSON para importar dados"
      />

      <motion.div
        whileHover={{ scale: isImporting ? 1 : 1.015 }}
        whileTap={{ scale: isImporting ? 1 : 0.98 }}
        transition={SPRING_TRANSITION}
      >
        <Button
          type="button"
          variant="outline"
          size="lg"
          disabled={isImporting}
          onClick={handleTriggerFilePicker}
          className="h-11 w-full cursor-pointer gap-2 text-sm font-medium"
        >
          <Upload className="size-4" />
          <span>{isImporting ? "Importando..." : "Importar dados"}</span>
        </Button>
      </motion.div>

      <AnimatePresence mode="wait">
        {error ? (
          <motion.div
            key="import-error"
            variants={errorVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            role="alert"
            className="flex items-start gap-2 overflow-hidden rounded-lg border border-destructive/30 bg-destructive/10 px-3 py-2 text-xs font-medium text-destructive"
          >
            <AlertCircle className="mt-0.5 size-3.5 shrink-0" />
            <span>{error}</span>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </motion.div>
  );
}
