import { Flame, Plus, SearchX } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

interface PecadosEmptyStateProps {
  hasSinsRegistered: boolean;
  onCreateSin: () => void;
  onClearFilters: () => void;
}

export function PecadosEmptyState({
  hasSinsRegistered,
  onCreateSin,
  onClearFilters,
}: PecadosEmptyStateProps) {
  return (
    <Card className="border-dashed border-border/80 bg-card/60 text-center">
      <CardHeader className="items-center">
        <div className="mb-2 flex size-12 items-center justify-center rounded-2xl bg-primary/10 text-primary">
          {hasSinsRegistered ? (
            <SearchX className="size-6" />
          ) : (
            <Flame className="size-6" />
          )}
        </div>
        <CardTitle className="text-lg">
          {hasSinsRegistered
            ? "Nenhum pecado encontrado"
            : "Nenhum pecado cadastrado ainda"}
        </CardTitle>
        <CardDescription className="max-w-md">
          {hasSinsRegistered
            ? "Não encontramos pecados com esse filtro ou termo de pesquisa. Tente limpar os filtros ou cadastrar um novo pecado."
            : "Comece cadastrando seus pecados ou escolha entre as sugestões mais conhecidas para acompanhar seu exame de consciência."}
        </CardDescription>
      </CardHeader>
      <CardContent className="flex flex-wrap items-center justify-center gap-2">
        {hasSinsRegistered ? (
          <Button type="button" variant="outline" onClick={onClearFilters}>
            Limpar filtros
          </Button>
        ) : null}
        <Button type="button" onClick={onCreateSin}>
          <Plus className="size-4" />
          Cadastrar novo pecado
        </Button>
      </CardContent>
    </Card>
  );
}
