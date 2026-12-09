import Link from "next/link";
import { motion } from "motion/react";
import { ArrowRight, BarChart3, BookOpenCheck } from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { useAppSelector } from "@/lib/store/useAppSelector";
import { getSavedUserName } from "@/utils/funcs/getSavedUserName";
import {
  MENU_SPRING,
  sectionCardVariants,
  sectionContentVariants,
} from "./menuMotion";

export function HomeSection() {
  const saveObject = useAppSelector((state) => state.saveObject.saveObject);
  const userName = getSavedUserName(saveObject) ?? "";

  return (
    <motion.section
      key="section-home"
      variants={sectionContentVariants}
      initial="hidden"
      animate="visible"
      exit="exit"
      className="flex flex-col gap-8"
    >
      <motion.div
        variants={sectionCardVariants}
        className="flex flex-col gap-2"
      >
        <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">
          Seja bem-vindo, {userName}
        </h1>
        <p className="max-w-2xl text-sm text-muted-foreground sm:text-base">
          Escolha uma das opções no menu lateral para iniciar seu exame de
          consciência ou acompanhar suas estatísticas.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <motion.div
          variants={sectionCardVariants}
          whileHover={{ y: -3 }}
          whileTap={{ scale: 0.99 }}
          transition={MENU_SPRING}
        >
          <Link
            href="/exame"
            className="group block w-full cursor-pointer rounded-2xl text-left outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <Card className="h-full border-border/70 bg-card/90 transition-colors group-hover:border-primary/40">
              <CardHeader>
                <div className="mb-2 flex size-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <BookOpenCheck className="size-5" />
                </div>
                <CardTitle className="text-lg">Exame de Consciências</CardTitle>
                <CardDescription>
                  Reflita sobre suas ações e registre seu exame de consciência.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <span className="inline-flex items-center gap-1.5 text-sm font-medium text-primary">
                  <span>Acessar</span>
                  <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-1" />
                </span>
              </CardContent>
            </Card>
          </Link>
        </motion.div>

        <motion.div
          variants={sectionCardVariants}
          whileHover={{ y: -3 }}
          whileTap={{ scale: 0.99 }}
          transition={MENU_SPRING}
        >
          <Link
            href="/estatisticas"
            className="group block w-full cursor-pointer rounded-2xl text-left outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <Card className="h-full border-border/70 bg-card/90 transition-colors group-hover:border-primary/40">
              <CardHeader>
                <div className="mb-2 flex size-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <BarChart3 className="size-5" />
                </div>
                <CardTitle className="text-lg">
                  Estatísticas dos pecados
                </CardTitle>
                <CardDescription>
                  Acompanhe padrões, frequência e evolução ao longo do tempo.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <span className="inline-flex items-center gap-1.5 text-sm font-medium text-primary">
                  <span>Visualizar</span>
                  <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-1" />
                </span>
              </CardContent>
            </Card>
          </Link>
        </motion.div>
      </div>
    </motion.section>
  );
}
