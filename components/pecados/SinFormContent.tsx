import { useMemo, useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { DialogClose, DialogFooter } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Switch } from "@/components/ui/switch";
import type { SinSuggestion } from "@/utils/funcs/sins/famousSinSuggestions";
import { filterSinSuggestions } from "@/utils/funcs/sins/filterSinSuggestions";
import { hasDuplicateSinName } from "@/utils/funcs/sins/hasDuplicateSinName";
import type { Sin } from "@/utils/objects/Sin";
import { SinSuggestionsBox } from "./SinSuggestionsBox";

export interface SinFormValues {
  name: string;
  isHardToResolve: boolean;
}

interface SinFormContentProps {
  existingSins: Sin[];
  sinToEdit: Sin | null;
  onSubmitSin: (values: SinFormValues) => void;
  onClose: () => void;
}

export function SinFormContent({
  existingSins,
  sinToEdit,
  onSubmitSin,
  onClose,
}: SinFormContentProps) {
  const [name, setName] = useState(sinToEdit?.getName() ?? "");
  const [isHardToResolve, setIsHardToResolve] = useState(
    sinToEdit?.getIsHardToResolve() ?? false,
  );
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const isEditing = sinToEdit !== null;

  const filteredSuggestions = useMemo(
    () => (isEditing ? [] : filterSinSuggestions(name, existingSins)),
    [existingSins, isEditing, name],
  );

  function selectSuggestion(suggestion: SinSuggestion) {
    setName(suggestion.name);
    if (typeof suggestion.defaultHardToResolve === "boolean") {
      setIsHardToResolve(suggestion.defaultHardToResolve);
    }
    setErrorMessage(null);
  }

  function submitForm(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const trimmedName = name.trim();

    if (!trimmedName) {
      setErrorMessage("Informe o nome do pecado para continuar.");
      return;
    }

    if (hasDuplicateSinName(existingSins, trimmedName, sinToEdit?.getId())) {
      setErrorMessage("Já existe um pecado cadastrado com esse nome.");
      return;
    }

    onSubmitSin({
      name: trimmedName,
      isHardToResolve,
    });
    onClose();
  }

  return (
    <form onSubmit={submitForm} noValidate className="flex flex-col gap-5">
      <div className="flex flex-col gap-2">
        <Label htmlFor="sin-name-input">Nome do pecado</Label>
        <Input
          id="sin-name-input"
          type="text"
          placeholder="Ex.: Soberba, Impaciência, Mentira..."
          value={name}
          onChange={(event) => {
            setName(event.target.value);
            if (errorMessage) {
              setErrorMessage(null);
            }
          }}
          aria-invalid={errorMessage !== null}
          autoFocus
        />
        {errorMessage ? (
          <p className="text-xs font-medium text-destructive">{errorMessage}</p>
        ) : null}
      </div>

      {!isEditing ? (
        <SinSuggestionsBox
          suggestions={filteredSuggestions}
          selectedName={name}
          onSelectSuggestion={selectSuggestion}
        />
      ) : null}

      <Separator />

      <div className="flex items-center justify-between gap-4 rounded-xl border border-border/80 bg-muted/20 p-3.5">
        <div className="flex flex-col gap-0.5">
          <Label
            htmlFor="sin-hard-switch"
            className="cursor-pointer text-sm font-medium"
          >
            Se é Difícil
          </Label>
          <span className="text-xs text-muted-foreground">
            Marque esta opção se este pecado exige mais atenção e esforço para
            ser superado.
          </span>
        </div>
        <Switch
          id="sin-hard-switch"
          checked={isHardToResolve}
          onCheckedChange={setIsHardToResolve}
        />
      </div>

      <DialogFooter>
        <DialogClose render={<Button type="button" variant="outline" />}>
          Cancelar
        </DialogClose>
        <Button type="submit">
          {isEditing ? "Salvar alterações" : "Cadastrar pecado"}
        </Button>
      </DialogFooter>
    </form>
  );
}
