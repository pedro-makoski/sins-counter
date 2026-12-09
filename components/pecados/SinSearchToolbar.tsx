import { Search, X } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import type { SinDifficultyFilter } from "@/utils/funcs/sins/filterSins";

interface SinSearchToolbarProps {
  searchQuery: string;
  difficultyFilter: SinDifficultyFilter;
  totalCount: number;
  hardCount: number;
  commonCount: number;
  onSearchQueryChange: (query: string) => void;
  onDifficultyFilterChange: (filter: SinDifficultyFilter) => void;
}

interface FilterOption {
  id: SinDifficultyFilter;
  label: string;
  count: number;
}

export function SinSearchToolbar({
  searchQuery,
  difficultyFilter,
  totalCount,
  hardCount,
  commonCount,
  onSearchQueryChange,
  onDifficultyFilterChange,
}: SinSearchToolbarProps) {
  const filterOptions: FilterOption[] = [
    { id: "all", label: "Todos", count: totalCount },
    { id: "hard", label: "Difíceis", count: hardCount },
    { id: "common", label: "Comuns", count: commonCount },
  ];

  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div className="relative flex-1">
        <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          type="text"
          value={searchQuery}
          onChange={(event) => onSearchQueryChange(event.target.value)}
          placeholder="Pesquisar pecados pelo nome..."
          aria-label="Pesquisar pecados"
          className="h-9 pr-9 pl-9"
        />
        {searchQuery ? (
          <Button
            type="button"
            variant="ghost"
            size="icon-xs"
            onClick={() => onSearchQueryChange("")}
            aria-label="Limpar pesquisa"
            className="absolute top-1/2 right-1.5 -translate-y-1/2 text-muted-foreground hover:text-foreground"
          >
            <X className="size-3.5" />
          </Button>
        ) : null}
      </div>

      <div className="flex flex-wrap items-center gap-1.5">
        {filterOptions.map((option) => {
          const isActive = difficultyFilter === option.id;

          return (
            <Button
              key={option.id}
              type="button"
              size="sm"
              variant={isActive ? "default" : "outline"}
              onClick={() => onDifficultyFilterChange(option.id)}
              className="gap-1.5"
            >
              <span>{option.label}</span>
              <Badge
                variant={isActive ? "secondary" : "outline"}
                className="h-4 min-w-4 justify-center px-1 text-[10px]"
              >
                {option.count}
              </Badge>
            </Button>
          );
        })}
      </div>
    </div>
  );
}
