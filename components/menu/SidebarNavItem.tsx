import Link from "next/link";
import { motion } from "motion/react";
import { cn } from "@/lib/utils";
import type { MenuItem } from "./menuItems";
import { MENU_SPRING } from "./menuMotion";

interface SidebarNavItemProps {
  item: MenuItem;
  isActive: boolean;
  layoutScope: string;
  onNavigate?: () => void;
}

export function SidebarNavItem({
  item,
  isActive,
  layoutScope,
  onNavigate,
}: SidebarNavItemProps) {
  const Icon = item.icon;

  return (
    <Link
      href={item.href}
      onClick={onNavigate}
      aria-current={isActive ? "page" : undefined}
      className="block rounded-xl outline-none focus-visible:ring-2 focus-visible:ring-sidebar-ring"
    >
      <motion.div
        whileHover={{ x: 2 }}
        whileTap={{ scale: 0.98 }}
        transition={MENU_SPRING}
        className={cn(
          "relative flex min-h-11 w-full cursor-pointer items-center gap-3 rounded-xl px-3.5 py-2.5 text-left text-sm font-medium transition-colors",
          isActive
            ? "text-sidebar-primary-foreground"
            : "text-sidebar-foreground/80 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground",
        )}
      >
        {isActive ? (
          <motion.span
            layoutId={`active-sidebar-indicator-${layoutScope}`}
            transition={MENU_SPRING}
            className="absolute inset-0 rounded-xl bg-sidebar-primary shadow-sm"
          />
        ) : null}

        <Icon className="relative z-10 size-4 shrink-0" />
        <span className="relative z-10 truncate">{item.label}</span>
      </motion.div>
    </Link>
  );
}
