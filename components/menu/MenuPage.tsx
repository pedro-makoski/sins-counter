import { useEffect, useState, type ReactNode } from "react";
import { useRouter } from "next/router";
import { AnimatePresence, motion } from "motion/react";
import { useAppSelector } from "@/lib/store/useAppSelector";
import { getSavedUserName } from "@/utils/funcs/getSavedUserName";
import type { MenuItem } from "./menuItems";
import { pageShellVariants } from "./menuMotion";
import { MobileSidebarDrawer } from "./MobileSidebarDrawer";
import { MobileTopBar } from "./MobileTopBar";
import { SidebarContent } from "./SidebarContent";

interface MenuPageProps {
  activeItem: MenuItem;
  pageKey: string;
  children: ReactNode;
}

export function MenuPage({ activeItem, pageKey, children }: MenuPageProps) {
  const router = useRouter();
  const { saveObject, loaded } = useAppSelector((state) => state.saveObject);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const userName = getSavedUserName(saveObject);

  useEffect(() => {
    if (loaded && !userName) {
      void router.replace("/");
    }
  }, [loaded, router, userName]);

  if (!loaded || !userName) {
    return <div className="min-h-screen w-full bg-background" />;
  }

  function handleEditName() {
    setIsMobileMenuOpen(false);
    void router.push("/?editar=1");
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
      className="flex min-h-screen w-full overflow-x-clip bg-background"
    >
      <aside className="hidden md:fixed md:inset-y-0 md:left-0 md:z-30 md:block md:w-72 md:border-r md:border-sidebar-border">
        <SidebarContent
          userName={userName}
          activeSection={activeItem.id}
          layoutScope="desktop"
          onEditName={handleEditName}
        />
      </aside>

      <MobileSidebarDrawer
        isOpen={isMobileMenuOpen}
        userName={userName}
        activeSection={activeItem.id}
        onEditName={handleEditName}
        onClose={handleCloseMobileMenu}
      />

      <div className="flex min-w-0 flex-1 flex-col md:pl-72">
        <MobileTopBar
          sectionTitle={activeItem.label}
          onOpenMenu={handleOpenMobileMenu}
        />

        <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-6 sm:px-8 sm:py-10">
          <AnimatePresence mode="wait">
            <motion.div
              key={pageKey}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.16 }}
            >
              {children}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>
    </motion.div>
  );
}
