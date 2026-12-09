import { useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import type { Data } from "@/utils/objects/SaveObject";
import { WelcomeImportAction } from "./WelcomeImportAction";
import {
  cardVariants,
  errorVariants,
  itemVariants,
  SPRING_TRANSITION,
} from "./welcomeMotion";

interface WelcomeFormProps {
  initialName: string;
  onComplete: (name: string) => void;
  onImportData: (data: Data) => void;
}

const INPUT_ID = "welcome-user-name";

export function WelcomeForm({
  initialName,
  onComplete,
  onImportData,
}: WelcomeFormProps) {
  const [name, setName] = useState(initialName);
  const [error, setError] = useState("");
  const [shakeKey, setShakeKey] = useState(0);

  function handleNameChange(value: string) {
    setName(value);
    if (error) {
      setError("");
    }
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const trimmedName = name.trim();
    if (!trimmedName) {
      setError("Por favor, informe seu nome para continuar.");
      setShakeKey((previous) => previous + 1);
      return;
    }

    onComplete(trimmedName);
  }

  return (
    <motion.div
      key="welcome-form"
      variants={cardVariants}
      initial="hidden"
      animate="visible"
      exit="exit"
      className="w-full max-w-md"
    >
      <Card className="border-border/70 bg-card/90 shadow-xl shadow-black/5 backdrop-blur-md">
        <CardHeader className="items-center text-center">
          <motion.div variants={itemVariants}>
            <CardTitle className="text-3xl font-semibold tracking-tight">
              Seja bem vindo
            </CardTitle>
          </motion.div>

          <motion.div variants={itemVariants}>
            <CardDescription className="text-base">
              Como gostaria de ser chamado?
            </CardDescription>
          </motion.div>
        </CardHeader>

        <CardContent>
          <form
            onSubmit={handleSubmit}
            noValidate
            className="flex flex-col gap-5"
          >
            <motion.div
              key={shakeKey}
              variants={itemVariants}
              animate={
                shakeKey > 0
                  ? {
                      x: [0, -8, 8, -5, 5, 0],
                      transition: { duration: 0.35 },
                    }
                  : undefined
              }
              className="flex flex-col gap-2"
            >
              <Label htmlFor={INPUT_ID} className="text-sm font-medium">
                Nome
              </Label>

              <Input
                id={INPUT_ID}
                name="nome"
                type="text"
                value={name}
                onChange={(event) => handleNameChange(event.target.value)}
                placeholder="Digite seu nome"
                autoComplete="name"
                autoFocus
                aria-invalid={Boolean(error)}
              />

              <AnimatePresence mode="wait">
                {error ? (
                  <motion.p
                    key="name-error"
                    variants={errorVariants}
                    initial="hidden"
                    animate="visible"
                    exit="exit"
                    role="alert"
                    className="overflow-hidden text-xs font-medium text-destructive"
                  >
                    {error}
                  </motion.p>
                ) : null}
              </AnimatePresence>
            </motion.div>

            <motion.div variants={itemVariants}>
              <motion.div
                whileHover={{ scale: 1.015 }}
                whileTap={{ scale: 0.98 }}
                transition={SPRING_TRANSITION}
              >
                <Button
                  type="submit"
                  size="lg"
                  className="group h-11 w-full cursor-pointer text-sm font-medium"
                >
                  <span>Concluir</span>
                  <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                </Button>
              </motion.div>
            </motion.div>
          </form>

          <WelcomeImportAction onImport={onImportData} />
        </CardContent>
      </Card>
    </motion.div>
  );
}
