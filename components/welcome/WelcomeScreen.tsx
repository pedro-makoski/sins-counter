import { useState, useSyncExternalStore } from "react";
import { AnimatePresence, MotionConfig, motion } from "motion/react";
import { MenuPage } from "@/components/menu/MenuPage";
import {
  getSavedUserNameServerSnapshot,
  loadSavedUserName,
  saveUserName,
  subscribeUserName,
} from "@/lib/userStorage";
import { WelcomeBackground } from "./WelcomeBackground";
import { WelcomeForm } from "./WelcomeForm";

export function WelcomeScreen() {
  const savedName = useSyncExternalStore(
    subscribeUserName,
    loadSavedUserName,
    getSavedUserNameServerSnapshot,
  );
  const [isEditing, setIsEditing] = useState(false);

  const shouldShowMenu = Boolean(savedName) && !isEditing;

  function handleComplete(name: string) {
    saveUserName(name);
    setIsEditing(false);
  }

  function handleEditName() {
    setIsEditing(true);
  }

  return (
    <MotionConfig reducedMotion="user">
      <AnimatePresence mode="wait">
        {shouldShowMenu && savedName ? (
          <MenuPage
            key="menu-page"
            userName={savedName}
            onEditName={handleEditName}
          />
        ) : (
          <motion.div
            key="welcome-stage"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="relative flex min-h-screen w-full items-center justify-center overflow-hidden bg-background px-4 py-12"
          >
            <WelcomeBackground />

            <main className="relative z-10 flex w-full items-center justify-center">
              <WelcomeForm
                initialName={savedName ?? ""}
                onComplete={handleComplete}
              />
            </main>
          </motion.div>
        )}
      </AnimatePresence>
    </MotionConfig>
  );
}
