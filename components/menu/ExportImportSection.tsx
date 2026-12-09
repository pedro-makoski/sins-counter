import { motion } from "motion/react";
import { ExportSaveSection } from "./ExportSaveSection";
import { ImportSaveSection } from "./ImportSaveSection";
import { sectionCardVariants, sectionContentVariants } from "./menuMotion";

export function ExportImportSection() {
  return (
    <motion.div
      key="section-export-import"
      variants={sectionContentVariants}
      initial="hidden"
      animate="visible"
      exit="exit"
      className="flex flex-col gap-6"
    >
      <motion.div
        variants={sectionCardVariants}
        className="flex flex-col gap-2"
      >
        <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">
          Export/Import
        </h1>
        <p className="max-w-2xl text-sm text-muted-foreground sm:text-base">
          Faça backup dos seus registros ou restaure seus dados a partir de um
          arquivo JSON salvo anteriormente.
        </p>
      </motion.div>

      <ImportSaveSection />

      <motion.hr
        variants={sectionCardVariants}
        className="my-2 border-0 border-t border-border/80"
      />

      <ExportSaveSection />
    </motion.div>
  );
}
