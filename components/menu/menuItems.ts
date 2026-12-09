import type { LucideIcon } from "lucide-react";
import { ArrowLeftRight, BookOpenCheck, Flame, Home } from "lucide-react";

export type MenuSectionId = "home" | "exame" | "pecados" | "export-import";

export interface MenuItem {
  id: MenuSectionId;
  href: string;
  label: string;
  description: string;
  icon: LucideIcon;
}

export const MENU_ITEMS: readonly MenuItem[] = [
  {
    id: "home",
    href: "/home",
    label: "Home",
    description: "Visão geral e acesso rápido às suas práticas diárias.",
    icon: Home,
  },
  {
    id: "exame",
    href: "/exame",
    label: "Exame de Consciências",
    description:
      "Reflita sobre suas ações e registre seu exame de consciência.",
    icon: BookOpenCheck,
  },
  {
    id: "pecados",
    href: "/pecados",
    label: "Pecados",
    description:
      "Cadastre, pesquise, edite e acompanhe cada pecado individualmente.",
    icon: Flame,
  },
  {
    id: "export-import",
    href: "/export-import",
    label: "Export/Import",
    description: "Importe ou exporte seus dados salvos em formato JSON.",
    icon: ArrowLeftRight,
  },
];

export function findMenuItemById(sectionId: MenuSectionId): MenuItem {
  return MENU_ITEMS.find((item) => item.id === sectionId) ?? MENU_ITEMS[0];
}

export function findMenuItemByHref(pathname: string): MenuItem | undefined {
  return MENU_ITEMS.find(
    (item) => pathname === item.href || pathname.startsWith(`${item.href}/`),
  );
}
