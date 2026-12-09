import type { Transition, Variants } from "motion/react";

export const FLUID_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export const SPRING_TRANSITION: Transition = {
  type: "spring",
  stiffness: 380,
  damping: 30,
  mass: 0.8,
};

export const cardVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 24,
    scale: 0.97,
  },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.55,
      ease: FLUID_EASE,
      staggerChildren: 0.08,
      delayChildren: 0.1,
    },
  },
  exit: {
    opacity: 0,
    y: -16,
    scale: 0.97,
    transition: {
      duration: 0.3,
      ease: FLUID_EASE,
    },
  },
};

export const itemVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 14,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.45,
      ease: FLUID_EASE,
    },
  },
};

export const iconPopVariants: Variants = {
  hidden: {
    opacity: 0,
    scale: 0.6,
    rotate: -12,
  },
  visible: {
    opacity: 1,
    scale: 1,
    rotate: 0,
    transition: {
      type: "spring",
      stiffness: 320,
      damping: 22,
    },
  },
};

export const errorVariants: Variants = {
  hidden: {
    opacity: 0,
    y: -6,
    height: 0,
  },
  visible: {
    opacity: 1,
    y: 0,
    height: "auto",
    transition: {
      duration: 0.25,
      ease: FLUID_EASE,
    },
  },
  exit: {
    opacity: 0,
    y: -6,
    height: 0,
    transition: {
      duration: 0.2,
      ease: FLUID_EASE,
    },
  },
};
