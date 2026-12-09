import { useMemo, useState, type FormEvent } from "react";
import Link from "next/link";
import { AlertTriangle, Check, Flame, Minus, Plus, Search } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button, buttonVariants } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { Textarea } from "@/components/ui/textarea";
import { normalizeSinSearchText } from "@/utils/funcs/sins/normalizeSinSearchText";
import type { Sin } from "@/utils/objects/Sin";

interface AddSinToExameDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  sins: Sin[];
  recordedSinIds: Set<string>;
  onAddSinRecord: (
    sinId: string,
    quantity: number,
    description: string,
  ) => void;
}

interface AddSinToExameFormProps {
  sins: Sin[];
  recordedSinIds: Set<string>;
  onAddSinRecord: (
    sinId: string,
    quantity: number,
    description: string,
  ) => void;
  onClose: () => void;
}

function AddSinToExameForm({
  sins,
  recordedSinIds,
  onAddSinRecord,
  onClose,
}: AddSinToExameFormProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedSinId, setSelectedSinId] = useState<string>("");
  const [quantity, setQuantity] = useState<number>(1);
  const [description, setDescription] = useState<string>("");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const filteredSins = useMemo(() => {
    const normalized = normalizeSinSearchText(searchQuery);
    if (!normalized) {
      return sins;
    }

    return sins.filter((sin) =>
      normalizeSinSearchText(sin.getName()).includes(normalized),
    );
  }, [searchQuery, sins]);

  function decreaseQuantity() {
    setQuantity((current) => Math.max(1, current - 1));
  }

  function increaseQuantity() {
    setQuantity((current) => current + 1);
  }

  function submitRecord(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!selectedSinId) {
      setErrorMessage("Selecione um pecado da lista para adicionar ao dia.");
      return;
    }

    if (!Number.isInteger(quantity) || quantity < 1) {
      setErrorMessage("Informe uma quantidade válida (mínimo 1).");
      return;
    }

    onAddSinRecord(selectedSinId, quantity, description.trim());
    onClose();
  }

  if (sins.length === 0) {
    return (
      <div className="flex flex-col items-center gap-4 py-4 text-center">
        <div className="flex size-12 items-center justify-center rounded-2xl bg-primary/10 text-primary">
          <Flame className="size-6" />
        </div>
        <div className="flex flex-col gap-1">
          <p className="text-sm font-medium text-foreground">
            Você ainda não cadastrou nenhum pecado
          </p>
          <p className="max-w-sm text-xs text-muted-foreground">
            Cadastre seus pecados na página Pecados para poder selecioná-los no
            seu exame de consciência.
          </p>
        </div>
        <Link
          href="/pecados"
          className={buttonVariants({ variant: "default" })}
        >
          Ir para Pecados
        </Link>
      </div>
    );
  }

  return (
    <form onSubmit={submitRecord} noValidate className="flex flex-col gap-4">
      <div className="flex flex-col gap-2">
        <Label htmlFor="exame-sin-search">Pesquisar pecado</Label>
        <div className="relative">
          <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            id="exame-sin-search"
            type="text"
            value={searchQuery}
            onChange={(event) => setSearchQuery(event.target.value)}
            placeholder="Filtrar pecados cadastrados..."
            className="h-9 pl-9"
          />
        </div>
      </div>

      <div className="rounded-xl border border-border/80 bg-muted/20">
        {filteredSins.length === 0 ? (
          <p className="px-3 py-5 text-center text-xs text-muted-foreground">
            Nenhum pecado encontrado para essa busca.
          </p>
        ) : (
          <ScrollArea className="h-48 w-full">
            <div className="flex flex-col gap-1.5 p-2">
              {filteredSins.map((sin) => {
                const isSelected = selectedSinId === sin.getId();
                const isAlreadyInExame = recordedSinIds.has(sin.getId());
                const isHard = sin.getIsHardToResolve();

                return (
                  <button
                    key={sin.getId()}
                    type="button"
                    onClick={() => {
                      setSelectedSinId(sin.getId());
                      setErrorMessage(null);
                    }}
                    data-selected={isSelected}
                    className="flex w-full cursor-pointer items-center justify-between gap-2 rounded-lg border border-transparent bg-background/80 px-3 py-2 text-left text-sm transition-colors hover:border-primary/40 hover:bg-accent focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none data-[selected=true]:border-primary data-[selected=true]:bg-primary/10"
                  >
                    <div className="flex min-w-0 items-center gap-2">
                      {isHard ? (
                        <AlertTriangle className="size-4 shrink-0 text-destructive" />
                      ) : (
                        <Flame className="size-4 shrink-0 text-primary" />
                      )}
                      <span className="truncate font-medium text-foreground">
                        {sin.getName()}
                      </span>
                      {isHard ? (
                        <Badge
                          variant="destructive"
                          className="h-4 text-[10px]"
                        >
                          Difícil
                        </Badge>
                      ) : null}
                      {isAlreadyInExame ? (
                        <Badge variant="outline" className="h-4 text-[10px]">
                          Já no dia
                        </Badge>
                      ) : null}
                    </div>
                    {isSelected ? (
                      <Check className="size-4 shrink-0 text-primary" />
                    ) : null}
                  </button>
                );
              })}
            </div>
          </ScrollArea>
        )}
      </div>

      <Separator />

      <div className="flex items-center justify-between gap-4 rounded-xl border border-border/80 bg-muted/20 p-3.5">
        <div className="flex flex-col gap-0.5">
          <Label htmlFor="exame-sin-quantity" className="text-sm font-medium">
            Quantidade de vezes
          </Label>
          <span className="text-xs text-muted-foreground">
            Se já estiver na lista do dia, a quantidade será somada.
          </span>
        </div>

        <div className="flex items-center gap-1.5">
          <Button
            type="button"
            variant="outline"
            size="icon-sm"
            onClick={decreaseQuantity}
            disabled={quantity <= 1}
            aria-label="Diminuir quantidade"
          >
            <Minus className="size-3.5" />
          </Button>
          <Input
            id="exame-sin-quantity"
            type="number"
            min={1}
            value={quantity}
            onChange={(event) => {
              const parsed = Number.parseInt(event.target.value, 10);
              setQuantity(Number.isNaN(parsed) ? 1 : Math.max(1, parsed));
            }}
            className="h-8 w-16 text-center tabular-nums"
          />
          <Button
            type="button"
            variant="outline"
            size="icon-sm"
            onClick={increaseQuantity}
            aria-label="Aumentar quantidade"
          >
            <Plus className="size-3.5" />
          </Button>
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <Label htmlFor="exame-sin-description">
          Descrição do pecado no dia (opcional)
        </Label>
        <Textarea
          id="exame-sin-description"
          value={description}
          onChange={(event) => setDescription(event.target.value)}
          placeholder="Descreva brevemente o contexto ou o que aconteceu..."
          className="min-h-20 resize-y"
        />
      </div>

      {errorMessage ? (
        <p className="text-xs font-medium text-destructive">{errorMessage}</p>
      ) : null}

      <DialogFooter>
        <DialogClose render={<Button type="button" variant="outline" />}>
          Cancelar
        </DialogClose>
        <Button type="submit">Adicionar ao exame</Button>
      </DialogFooter>
    </form>
  );
}

export function AddSinToExameDialog({
  open,
  onOpenChange,
  sins,
  recordedSinIds,
  onAddSinRecord,
}: AddSinToExameDialogProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>Adicionar pecado ao dia</DialogTitle>
          <DialogDescription>
            Escolha o pecado e a quantidade de vezes para registrar no histórico
            deste exame.
          </DialogDescription>
        </DialogHeader>

        {open ? (
          <AddSinToExameForm
            sins={sins}
            recordedSinIds={recordedSinIds}
            onAddSinRecord={onAddSinRecord}
            onClose={() => onOpenChange(false)}
          />
        ) : null}
      </DialogContent>
    </Dialog>
  );
}
