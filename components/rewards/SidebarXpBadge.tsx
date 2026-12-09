import { motion } from "motion/react";
import { Sparkles } from "lucide-react";
import { MENU_EASE } from "@/components/menu/menuMotion";
import { calculateLevelProgress } from "@/utils/funcs/rewards/calculateLevelProgress";

interface SidebarXpBadgeProps {
  totalXp: number;
}

export function SidebarXpBadge({ totalXp }: SidebarXpBadgeProps) {
  const progress = calculateLevelProgress(totalXp);

  return (
    <div className="flex flex-col gap-2 rounded-xl border border-sidebar-border/80 bg-sidebar-accent/40 px-3 py-2.5">
      <div className="flex items-center justify-between gap-2 text-xs">
        <span className="inline-flex items-center gap-1.5 font-semibold text-sidebar-foreground">
          <Sparkles className="size-3.5 text-primary" />
          Nível {progress.level}
        </span>
        <span className="font-medium tabular-nums text-muted-foreground">
          {progress.totalXp} XP
        </span>
      </div>

      <div className="h-1.5 w-full overflow-hidden rounded-full bg-muted">
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.45, ease: MENU_EASE }}
          style={{ width: `${Math.max(4, progress.progressPercent)}%` }}
          className="h-full origin-left rounded-full bg-primary"
        />
      </div>

      <p className="text-[11px] tabular-nums text-muted-foreground">
        {progress.currentLevelXp}/{progress.nextLevelXp} XP para o nível{" "}
        {progress.level + 1}
      </p>
    </div>
  );
}
