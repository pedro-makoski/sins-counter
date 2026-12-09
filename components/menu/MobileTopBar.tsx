import { Menu } from "lucide-react";
import { Button } from "@/components/ui/button";

interface MobileTopBarProps {
  sectionTitle: string;
  onOpenMenu: () => void;
}

export function MobileTopBar({ sectionTitle, onOpenMenu }: MobileTopBarProps) {
  return (
    <header className="sticky top-0 z-30 flex h-14 items-center gap-3 border-b border-border bg-background/90 px-4 backdrop-blur-md md:hidden">
      <Button
        type="button"
        variant="ghost"
        size="icon"
        onClick={onOpenMenu}
        aria-label="Abrir menu"
        className="size-10 cursor-pointer"
      >
        <Menu className="size-5" />
      </Button>

      <span className="truncate text-base font-semibold tracking-tight">
        {sectionTitle}
      </span>
    </header>
  );
}
