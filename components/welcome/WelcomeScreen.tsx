import { useEffect } from "react";
import { useRouter } from "next/router";
import { motion } from "motion/react";
import { setData } from "@/lib/store/saveObjectSlice";
import { useAppDispatch } from "@/lib/store/useAppDispatch";
import { useAppSelector } from "@/lib/store/useAppSelector";
import { getSavedUserName } from "@/utils/funcs/getSavedUserName";
import type { Data } from "@/utils/objects/SaveObject";
import { WelcomeBackground } from "./WelcomeBackground";
import { WelcomeForm } from "./WelcomeForm";

export function WelcomeScreen() {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const { saveObject, loaded } = useAppSelector((state) => state.saveObject);

  const savedName = getSavedUserName(saveObject);
  const isEditing = router.query.editar === "1";
  const shouldRedirectToHome =
    router.isReady && loaded && Boolean(savedName) && !isEditing;

  useEffect(() => {
    if (shouldRedirectToHome) {
      void router.replace("/home");
    }
  }, [router, shouldRedirectToHome]);

  function handleComplete(name: string) {
    const sanitizedName = name.trim();

    dispatch(
      setData((actual) => {
        actual.getMe().setNome(sanitizedName);
      }),
    );

    void router.push("/home");
  }

  function handleImportData(importedData: Data) {
    dispatch(
      setData((actual) => {
        actual.setData(importedData);
      }),
    );

    void router.push("/home");
  }

  if (!loaded || !router.isReady || shouldRedirectToHome) {
    return <div className="min-h-screen w-full bg-background" />;
  }

  return (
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
          key={savedName ?? "new-user"}
          initialName={savedName ?? ""}
          onComplete={handleComplete}
          onImportData={handleImportData}
        />
      </main>
    </motion.div>
  );
}
