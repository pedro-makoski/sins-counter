import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/router";
import { motion } from "motion/react";
import { ArrowLeft, CheckCircle2, ShieldAlert, Sparkles } from "lucide-react";
import { cn } from "cn";
import { Badge } from "@/components/ui/badge";
import { Button, buttonVariants } from "@/components/ui/button";
import {
  MENU_SPRING,
  sectionCardVariants,
  sectionContentVariants,
} from "@/components/menu/menuMotion";
import { useAppSelector } from "@/lib/store/useAppSelector";
import { playCongratsSound } from "@/utils/funcs/audio/playCongratsSound";
import { selectPrayersForSin } from "@/utils/funcs/prayers/selectPrayersForSin";
import { findSinById } from "@/utils/funcs/sins/findSinById";
import { ConfettiOverlay } from "./ConfettiOverlay";
import { PrayerCard } from "./PrayerCard";

interface TemptationHelpScreenProps {
  sinId: string;
}

const CELEBRATION_REDIRECT_DELAY_MS = 2200;

export function TemptationHelpScreen({ sinId }: TemptationHelpScreenProps) {
  const router = useRouter();
  const sins = useAppSelector((state) => state.saveObject.saveObject.getSins());
  const sin = sinId ? findSinById(sins, sinId) : undefined;
  const sinName = sin?.getName();

  const [isResolved, setIsResolved] = useState(false);
  const redirectTimeoutRef = useRef<number | null>(null);

  const recommendedPrayers = useMemo(
    () => selectPrayersForSin(sinName),
    [sinName],
  );

  useEffect(() => {
    return () => {
      if (redirectTimeoutRef.current !== null) {
        window.clearTimeout(redirectTimeoutRef.current);
      }
    };
  }, []);

  function completeTemptationHelp() {
    if (isResolved) {
      return;
    }

    setIsResolved(true);
    playCongratsSound();

    redirectTimeoutRef.current = window.setTimeout(() => {
      void router.push("/home");
    }, CELEBRATION_REDIRECT_DELAY_MS);
  }

  return (
    <div className="relative min-h-screen w-full overflow-x-hidden bg-background">
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 bg-[radial-gradient(ellipse_at_top,var(--color-primary)/0.08,transparent_60%)]"
      />

      <ConfettiOverlay active={isResolved} />

      <motion.main
        variants={sectionContentVariants}
        initial="hidden"
        animate="visible"
        className="relative z-10 mx-auto flex min-h-screen w-full max-w-3xl flex-col gap-6 px-4 pt-6 pb-28 sm:px-6 sm:pt-10"
      >
        <motion.div
          variants={sectionCardVariants}
          className="flex items-center justify-between"
        >
          <Link
            href="/pecados"
            className={cn(
              buttonVariants({ variant: "ghost", size: "sm" }),
              "-ml-2 text-muted-foreground hover:text-foreground",
            )}
          >
            <ArrowLeft className="size-4" />
            Voltar para Pecados
          </Link>
        </motion.div>

        <motion.header
          variants={sectionCardVariants}
          className="flex flex-col items-start gap-3 rounded-2xl border border-border/70 bg-card/90 p-5 sm:p-6"
        >
          <div className="flex flex-wrap items-center gap-2.5">
            <div className="flex size-11 items-center justify-center rounded-2xl bg-primary/10 text-primary">
              <ShieldAlert className="size-5" />
            </div>
            {sinName ? (
              <Badge variant="secondary" className="text-xs">
                {sinName}
              </Badge>
            ) : null}
          </div>

          <div className="flex flex-col gap-1.5">
            <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">
              Ajuda na tentação
            </h1>
            <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
              Respire fundo, afaste-se da ocasião de pecado e reze com calma uma
              ou mais das orações completas abaixo até retomar a paz.
            </p>
          </div>
        </motion.header>

        <section
          aria-label="Orações recomendadas"
          className="flex flex-col gap-4"
        >
          {recommendedPrayers.map((prayer) => (
            <PrayerCard key={prayer.id} prayer={prayer} />
          ))}
        </section>
      </motion.main>

      <div className="fixed inset-x-0 bottom-0 z-20 border-t border-border/70 bg-background/90 backdrop-blur-md">
        <div className="mx-auto flex w-full max-w-3xl items-center justify-between gap-3 px-4 py-3.5 sm:px-6">
          <Link
            href="/pecados"
            className={cn(
              buttonVariants({ variant: "outline", size: "lg" }),
              "flex-1 sm:flex-none",
            )}
          >
            <ArrowLeft className="size-4" />
            Voltar
          </Link>

          <motion.div
            whileTap={isResolved ? undefined : { scale: 0.98 }}
            transition={MENU_SPRING}
            className="flex-1 sm:flex-none"
          >
            <Button
              type="button"
              size="lg"
              disabled={isResolved}
              onClick={completeTemptationHelp}
              className="w-full sm:min-w-44"
            >
              {isResolved ? (
                <>
                  <Sparkles className="size-4" />
                  Resolvido!
                </>
              ) : (
                <>
                  <CheckCircle2 className="size-4" />
                  Resolvido
                </>
              )}
            </Button>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
