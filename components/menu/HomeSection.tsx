import { useMemo } from "react";
import Link from "next/link";
import { motion } from "motion/react";
import { ArrowRight, BookOpenCheck, Flame } from "lucide-react";
import { HardSinsStreakChartCard } from "@/components/home/HardSinsStreakChartCard";
import { PlayerProgressCard } from "@/components/rewards/PlayerProgressCard";
import { WeeklyRewardsCard } from "@/components/rewards/WeeklyRewardsCard";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { useAppSelector } from "@/lib/store/useAppSelector";
import { getSavedUserName } from "@/utils/funcs/getSavedUserName";
import { evaluateRewardsProgress } from "@/utils/funcs/rewards/evaluateRewardsProgress";
import { buildHardSinsStreakComparison } from "@/utils/funcs/sins/buildHardSinsStreakComparison";
import {
  MENU_SPRING,
  sectionCardVariants,
  sectionContentVariants,
} from "./menuMotion";

export function HomeSection() {
  const saveObject = useAppSelector((state) => state.saveObject.saveObject);
  const userName = getSavedUserName(saveObject) ?? "";
  const sins = saveObject.getSins();
  const exames = saveObject.getExamesDeConsciencia();
  const userXp = saveObject.getMe().getXp();
  const hardSinsComparison = useMemo(
    () => buildHardSinsStreakComparison(sins),
    [sins],
  );
  const rewardsSummary = useMemo(
    () => evaluateRewardsProgress(exames, sins),
    [exames, sins],
  );
  const rewardMilestones = useMemo(
    () => Object.values(rewardsSummary.nextMilestonesBySinId),
    [rewardsSummary],
  );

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
          consciência ou gerenciar seus pecados.
        </p>
      </motion.div>

      <motion.div variants={sectionCardVariants}>
        <PlayerProgressCard
          totalXp={userXp}
          concludedExamesCount={rewardsSummary.concludedExamesCount}
          weeklyRewardsCount={rewardsSummary.allRewards.length}
        />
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
            href="/pecados"
            className="group block w-full cursor-pointer rounded-2xl text-left outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <Card className="h-full border-border/70 bg-card/90 transition-colors group-hover:border-primary/40">
              <CardHeader>
                <div className="mb-2 flex size-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <Flame className="size-5" />
                </div>
                <CardTitle className="text-lg">Pecados</CardTitle>
                <CardDescription>
                  Cadastre e acompanhe cada pecado individualmente.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <span className="inline-flex items-center gap-1.5 text-sm font-medium text-primary">
                  <span>Gerenciar</span>
                  <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-1" />
                </span>
              </CardContent>
            </Card>
          </Link>
        </motion.div>
      </div>

      <motion.div variants={sectionCardVariants}>
        <WeeklyRewardsCard
          rewards={rewardsSummary.allRewards}
          milestones={rewardMilestones}
        />
      </motion.div>

      <motion.div variants={sectionCardVariants}>
        <HardSinsStreakChartCard items={hardSinsComparison} />
      </motion.div>
    </motion.section>
  );
}
