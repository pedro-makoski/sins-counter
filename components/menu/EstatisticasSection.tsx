import { motion } from "motion/react";
import { BarChart3 } from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { sectionCardVariants, sectionContentVariants } from "./menuMotion";

export function EstatisticasSection() {
  return (
    <motion.section
      key="section-estatisticas"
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
          Estatísticas dos pecados
        </h1>
        <p className="max-w-2xl text-sm text-muted-foreground sm:text-base">
          Visualize indicadores e acompanhe sua evolução com base nos seus
          registros.
        </p>
      </motion.div>

      <motion.div variants={sectionCardVariants}>
        <Card className="border-border/70 bg-card/90">
          <CardHeader>
            <div className="mb-2 flex size-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
              <BarChart3 className="size-5" />
            </div>
            <CardTitle className="text-xl">Resumo Geral</CardTitle>
            <CardDescription>
              As estatísticas aparecerão automaticamente assim que você
              registrar seus primeiros exames.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">
              Ainda não há dados suficientes para exibir gráficos.
            </p>
          </CardContent>
        </Card>
      </motion.div>
    </motion.section>
  );
}
