import { AnimatePresence, motion } from "motion/react";
import { Sparkles } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import type { SinSuggestion } from "@/utils/funcs/sins/famousSinSuggestions";

interface SinSuggestionsBoxProps {
  suggestions: SinSuggestion[];
  selectedName: string;
  onSelectSuggestion: (suggestion: SinSuggestion) => void;
}

export function SinSuggestionsBox({
  suggestions,
  selectedName,
  onSelectSuggestion,
}: SinSuggestionsBoxProps) {
  const normalizedSelected = selectedName.trim().toLowerCase();

  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
          <Sparkles className="size-3.5 text-primary" />
          Sugestões de pecados famosos
        </span>
        <span className="text-xs text-muted-foreground">
          {suggestions.length} disponíveis
        </span>
      </div>

      <div className="rounded-xl border border-border/80 bg-muted/30">
        {suggestions.length === 0 ? (
          <p className="px-3 py-4 text-center text-xs text-muted-foreground">
            Nenhuma sugestão correspondente disponível. Você pode cadastrar o
            nome digitado livremente.
          </p>
        ) : (
          <ScrollArea className="h-40 w-full">
            <div className="flex flex-wrap gap-2 p-3">
              <AnimatePresence mode="popLayout">
                {suggestions.map((suggestion) => {
                  const isSelected =
                    suggestion.name.toLowerCase() === normalizedSelected;

                  return (
                    <motion.button
                      key={suggestion.name}
                      type="button"
                      layout
                      initial={{ opacity: 0, scale: 0.94 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.92 }}
                      transition={{ duration: 0.16 }}
                      onClick={() => onSelectSuggestion(suggestion)}
                      className="group inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-border/80 bg-background px-2.5 py-1.5 text-left text-xs font-medium transition-colors hover:border-primary/50 hover:bg-accent focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none data-[selected=true]:border-primary data-[selected=true]:bg-primary/10"
                      data-selected={isSelected}
                    >
                      <span className="text-foreground">{suggestion.name}</span>
                      <Badge
                        variant="secondary"
                        className="h-4 px-1.5 text-[10px] font-normal"
                      >
                        {suggestion.category}
                      </Badge>
                    </motion.button>
                  );
                })}
              </AnimatePresence>
            </div>
          </ScrollArea>
        )}
      </div>
    </div>
  );
}
