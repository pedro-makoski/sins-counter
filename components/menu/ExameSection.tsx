import { motion } from "motion/react";
import { BookOpenCheck } from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { sectionCardVariants, sectionContentVariants } from "./menuMotion";

export function ExameSection() {
  return (
    <motion.section
      key="section-exame"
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
          Exame de Consciências
        </h1>
        <p className="max-w-2xl text-sm text-muted-foreground sm:text-base">
          Reserve um momento de reflexão para revisar suas ações e registrar
          seus exames.
        </p>
      </motion.div>

      <motion.div variants={sectionCardVariants}>
        <Card className="border-border/70 bg-card/90">
          <CardHeader>
            <div className="mb-2 flex size-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
              <BookOpenCheck className="size-5" />
            </div>
            <CardTitle className="text-xl">Novo Exame</CardTitle>
            <CardDescription>
              Em breve você poderá conduzir e salvar seus exames de consciência
              por aqui.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">
              Nenhum exame registrado até o momento.
            </p>
          </CardContent>
        </Card>
      </motion.div>
    </motion.section>
  );
}
