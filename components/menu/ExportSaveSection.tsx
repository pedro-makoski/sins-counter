import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { CheckCircle2, Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { useAppSelector } from "@/lib/store/useAppSelector";
import { downloadSaveObjectJson } from "@/utils/funcs/saveTransfer/downloadSaveObjectJson";
import { MENU_SPRING, sectionCardVariants } from "./menuMotion";

export function ExportSaveSection() {
  const saveObject = useAppSelector((state) => state.saveObject.saveObject);
  const [hasExported, setHasExported] = useState(false);

  function handleExportJson() {
    downloadSaveObjectJson(saveObject);
    setHasExported(true);
  }

  return (
    <motion.section
      variants={sectionCardVariants}
      aria-labelledby="export-section-title"
    >
      <Card className="border-border/70 bg-card/90">
        <CardHeader>
          <div className="mb-2 flex size-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
            <Download className="size-5" />
          </div>
          <CardTitle id="export-section-title" className="text-xl">
            Exportar Dados
          </CardTitle>
          <CardDescription>
            Baixe uma cópia de segurança completa do seu objeto de salvamento em
            formato JSON.
          </CardDescription>
        </CardHeader>

        <CardContent className="flex flex-col gap-4">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <motion.div
              whileHover={{ scale: 1.015 }}
              whileTap={{ scale: 0.98 }}
              transition={MENU_SPRING}
              className="w-full sm:w-auto"
            >
              <Button
                type="button"
                size="lg"
                onClick={handleExportJson}
                className="h-11 w-full cursor-pointer gap-2 rounded-xl px-5 sm:w-auto"
              >
                <Download className="size-4" />
                <span>Baixar JSON</span>
              </Button>
            </motion.div>
          </div>

          <AnimatePresence>
            {hasExported ? (
              <motion.div
                key="export-success"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.2 }}
                role="status"
                className="flex items-start gap-2.5 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-700 dark:text-emerald-300"
              >
                <CheckCircle2 className="mt-0.5 size-4 shrink-0" />
                <span>Arquivo JSON gerado e download iniciado.</span>
              </motion.div>
            ) : null}
          </AnimatePresence>
        </CardContent>
      </Card>
    </motion.section>
  );
}
