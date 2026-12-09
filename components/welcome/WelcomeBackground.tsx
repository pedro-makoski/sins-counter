import { motion } from "motion/react";

export function WelcomeBackground() {
  return (
    <>
      <motion.div
        aria-hidden="true"
        animate={{
          scale: [1, 1.08, 1],
          opacity: [0.35, 0.55, 0.35],
        }}
        transition={{
          duration: 9,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="pointer-events-none absolute -top-32 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-primary/10 blur-3xl"
      />

      <motion.div
        aria-hidden="true"
        animate={{
          scale: [1.05, 0.96, 1.05],
          opacity: [0.25, 0.4, 0.25],
        }}
        transition={{
          duration: 11,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="pointer-events-none absolute -bottom-32 right-1/4 h-80 w-80 rounded-full bg-secondary blur-3xl"
      />
    </>
  );
}
