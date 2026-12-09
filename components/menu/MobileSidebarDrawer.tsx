import { AnimatePresence, motion } from "motion/react";
import type { MenuSectionId } from "./menuItems";
import { drawerBackdropVariants, drawerPanelVariants } from "./menuMotion";
import { SidebarContent } from "./SidebarContent";

interface MobileSidebarDrawerProps {
  isOpen: boolean;
  userName: string;
  activeSection: MenuSectionId;
  onSelectSection: (sectionId: MenuSectionId) => void;
  onEditName: () => void;
  onClose: () => void;
}

export function MobileSidebarDrawer({
  isOpen,
  userName,
  activeSection,
  onSelectSection,
  onEditName,
  onClose,
}: MobileSidebarDrawerProps) {
  return (
    <AnimatePresence>
      {isOpen ? (
        <div
          className="fixed inset-0 z-50 md:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Menu lateral"
        >
          <motion.div
            variants={drawerBackdropVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            onClick={onClose}
            className="fixed inset-0 bg-foreground/30 backdrop-blur-xs"
          />

          <motion.aside
            variants={drawerPanelVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="fixed inset-y-0 left-0 z-10 w-72 max-w-[85vw] border-r border-sidebar-border shadow-2xl"
          >
            <SidebarContent
              userName={userName}
              activeSection={activeSection}
              layoutScope="mobile"
              onSelectSection={onSelectSection}
              onEditName={onEditName}
              onCloseMobile={onClose}
            />
          </motion.aside>
        </div>
      ) : null}
    </AnimatePresence>
  );
}
