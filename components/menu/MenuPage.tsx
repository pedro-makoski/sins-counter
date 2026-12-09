import { useState } from "react";
import { motion } from "motion/react";
import { findMenuItemById, type MenuSectionId } from "./menuItems";
import { pageShellVariants } from "./menuMotion";
import { MenuPageContent } from "./MenuPageContent";
import { MobileSidebarDrawer } from "./MobileSidebarDrawer";
import { MobileTopBar } from "./MobileTopBar";
import { SidebarContent } from "./SidebarContent";

interface MenuPageProps {
  userName: string;
  onEditName: () => void;
}

export function MenuPage({ userName, onEditName }: MenuPageProps) {
  const [activeSection, setActiveSection] = useState<MenuSectionId>("home");
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const currentMenuItem = findMenuItemById(activeSection);

  function handleSelectSection(sectionId: MenuSectionId) {
    setActiveSection(sectionId);
    setIsMobileMenuOpen(false);
  }

  function handleEditName() {
    setIsMobileMenuOpen(false);
    onEditName();
  }

  function handleOpenMobileMenu() {
    setIsMobileMenuOpen(true);
  }

  function handleCloseMobileMenu() {
    setIsMobileMenuOpen(false);
  }

  return (
    <motion.div
      variants={pageShellVariants}
      initial="hidden"
      animate="visible"
      exit="exit"
      className="flex min-h-screen w-full overflow-x-hidden bg-background"
    >
      <aside className="hidden md:sticky md:top-0 md:block md:h-screen md:w-72 md:shrink-0 md:border-r md:border-sidebar-border">
        <SidebarContent
          userName={userName}
          activeSection={activeSection}
          layoutScope="desktop"
          onSelectSection={handleSelectSection}
          onEditName={handleEditName}
        />
      </aside>

      <MobileSidebarDrawer
        isOpen={isMobileMenuOpen}
        userName={userName}
        activeSection={activeSection}
        onSelectSection={handleSelectSection}
        onEditName={handleEditName}
        onClose={handleCloseMobileMenu}
      />

      <div className="flex min-w-0 flex-1 flex-col">
        <MobileTopBar
          sectionTitle={currentMenuItem.label}
          onOpenMenu={handleOpenMobileMenu}
        />

        <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-6 sm:px-8 sm:py-10">
          <MenuPageContent
            userName={userName}
            activeSection={activeSection}
            onNavigate={handleSelectSection}
          />
        </main>
      </div>
    </motion.div>
  );
}
