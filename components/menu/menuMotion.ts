import type { Transition, Variants } from "motion/react";

export const MENU_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export const MENU_SPRING: Transition = {
  type: "spring",
  stiffness: 400,
  damping: 32,
  mass: 0.8,
};

export const pageShellVariants: Variants = {
  hidden: {
    opacity: 0,
  },
  visible: {
    opacity: 1,
    transition: {
      duration: 0.35,
      ease: MENU_EASE,
    },
  },
  exit: {
    opacity: 0,
    transition: {
      duration: 0.2,
      ease: MENU_EASE,
    },
  },
};

export const sectionContentVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 16,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.35,
      ease: MENU_EASE,
      staggerChildren: 0.06,
    },
  },
  exit: {
    opacity: 0,
    y: -10,
    transition: {
      duration: 0.2,
      ease: MENU_EASE,
    },
  },
};

export const sectionCardVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 12,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.35,
      ease: MENU_EASE,
    },
  },
};

export const drawerBackdropVariants: Variants = {
  hidden: {
    opacity: 0,
  },
  visible: {
    opacity: 1,
    transition: {
      duration: 0.22,
      ease: MENU_EASE,
    },
  },
  exit: {
    opacity: 0,
    transition: {
      duration: 0.18,
      ease: MENU_EASE,
    },
  },
};

export const drawerPanelVariants: Variants = {
  hidden: {
    x: "-100%",
  },
  visible: {
    x: 0,
    transition: {
      duration: 0.3,
      ease: MENU_EASE,
    },
  },
  exit: {
    x: "-100%",
    transition: {
      duration: 0.22,
      ease: MENU_EASE,
    },
  },
};
