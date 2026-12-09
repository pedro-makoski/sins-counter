import { motion } from "motion/react";
import { Pencil, User, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SidebarXpBadge } from "@/components/rewards/SidebarXpBadge";
import { MENU_ITEMS, type MenuSectionId } from "./menuItems";
import { MENU_SPRING } from "./menuMotion";
import { SidebarNavItem } from "./SidebarNavItem";

interface SidebarContentProps {
  userName: string;
  userXp: number;
  activeSection: MenuSectionId;
  layoutScope: string;
  onEditName: () => void;
  onNavigate?: () => void;
  onCloseMobile?: () => void;
}

export function SidebarContent({
  userName,
  userXp,
  activeSection,
  layoutScope,
  onEditName,
  onNavigate,
  onCloseMobile,
}: SidebarContentProps) {
  return (
    <div className="flex h-full flex-col bg-sidebar text-sidebar-foreground">
      <div className="flex items-center justify-between gap-3 border-b border-sidebar-border px-5 py-5">
        <div className="flex min-w-0 items-center gap-3">
          <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-sidebar-primary/10 text-sidebar-primary">
            <User className="size-5" />
          </div>
          <div className="min-w-0">
            <p className="text-xs font-medium tracking-wide text-muted-foreground uppercase">
              Bem-vindo
            </p>
            <p className="truncate text-sm font-semibold text-sidebar-foreground">
              {userName}
            </p>
          </div>
        </div>

        {onCloseMobile ? (
          <Button
            type="button"
            variant="ghost"
            size="icon"
            onClick={onCloseMobile}
            aria-label="Fechar menu"
            className="shrink-0 cursor-pointer md:hidden"
          >
            <X className="size-5" />
          </Button>
        ) : null}
      </div>

      <div className="border-b border-sidebar-border px-3 py-3">
        <SidebarXpBadge totalXp={userXp} />
      </div>

      <nav
        aria-label="Menu principal"
        className="flex flex-1 flex-col gap-1.5 overflow-y-auto px-3 py-4"
      >
        {MENU_ITEMS.map((item) => (
          <SidebarNavItem
            key={item.id}
            item={item}
            isActive={activeSection === item.id}
            layoutScope={layoutScope}
            onNavigate={onNavigate}
          />
        ))}
      </nav>

      <div className="mt-auto border-t border-sidebar-border p-4">
        <motion.div
          whileHover={{ scale: 1.015 }}
          whileTap={{ scale: 0.98 }}
          transition={MENU_SPRING}
        >
          <Button
            type="button"
            variant="outline"
            size="lg"
            onClick={onEditName}
            className="h-11 w-full cursor-pointer justify-start gap-2.5 rounded-xl px-3.5 text-sm font-medium"
          >
            <Pencil className="size-4 shrink-0" />
            <span>Alterar nome</span>
          </Button>
        </motion.div>
      </div>
    </div>
  );
}
