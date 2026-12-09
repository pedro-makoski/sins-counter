import { AnimatePresence } from "motion/react";
import { EstatisticasSection } from "./EstatisticasSection";
import { ExameSection } from "./ExameSection";
import { HomeSection } from "./HomeSection";
import type { MenuSectionId } from "./menuItems";

interface MenuPageContentProps {
  userName: string;
  activeSection: MenuSectionId;
  onNavigate: (sectionId: MenuSectionId) => void;
}

export function MenuPageContent({
  userName,
  activeSection,
  onNavigate,
}: MenuPageContentProps) {
  function renderActiveSection() {
    if (activeSection === "exame") {
      return <ExameSection key="exame" />;
    }

    if (activeSection === "estatisticas") {
      return <EstatisticasSection key="estatisticas" />;
    }

    return (
      <HomeSection key="home" userName={userName} onNavigate={onNavigate} />
    );
  }

  return <AnimatePresence mode="wait">{renderActiveSection()}</AnimatePresence>;
}
