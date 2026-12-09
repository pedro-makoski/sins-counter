import type { LucideIcon } from "lucide-react";
import { BarChart3, BookOpenCheck, Home } from "lucide-react";

export type MenuSectionId = "home" | "exame" | "estatisticas";

export interface MenuItem {
  id: MenuSectionId;
  label: string;
  description: string;
  icon: LucideIcon;
}

export const MENU_ITEMS: readonly MenuItem[] = [
  {
    id: "home",
    label: "Home",
    description: "Visão geral e acesso rápido às suas práticas diárias.",
    icon: Home,
  },
  {
    id: "exame",
    label: "Exame de Consciências",
    description:
      "Reflita sobre suas ações e registre seu exame de consciência.",
    icon: BookOpenCheck,
  },
  {
    id: "estatisticas",
    label: "Estatísticas dos pecados",
    description: "Acompanhe padrões, frequência e evolução ao longo do tempo.",
    icon: BarChart3,
  },
];

export function findMenuItemById(sectionId: MenuSectionId): MenuItem {
  return MENU_ITEMS.find((item) => item.id === sectionId) ?? MENU_ITEMS[0];
}
