import { useRef, useState } from "react";
import {
  Bold,
  Check,
  Eye,
  Heading2,
  Italic,
  List,
  ListChecks,
  NotebookPen,
  PencilLine,
  Quote,
  Sparkles,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Textarea } from "@/components/ui/textarea";
import { MarkdownPreview } from "./MarkdownPreview";

interface ExameMarkdownReflectionCardProps {
  value: string;
  onSaveValue: (nextValue: string) => void;
}

type ReflectionTab = "edit" | "preview";

const REFLECTION_TEMPLATE = [
  "## Reflexão do dia",
  "O que me levou a cair hoje e em quais momentos estive mais vulnerável?",
  "",
  "## Sugestões de melhorias para amanhã",
  "- [ ] Evitar situações ou gatilhos que me aproximam do erro",
  "- [ ] Reservar um momento de silêncio e oração ao acordar",
  "- [ ] Praticar uma virtude oposta com mais atenção",
  "",
  "> Recomeçar com humildade e constância todos os dias.",
].join("\n");

export function ExameMarkdownReflectionCard({
  value,
  onSaveValue,
}: ExameMarkdownReflectionCardProps) {
  const [activeTab, setActiveTab] = useState<ReflectionTab>("edit");
  const textareaRef = useRef<HTMLTextAreaElement | null>(null);

  function insertMarkdownSnippet(
    prefix: string,
    suffix = "",
    placeholder = "",
  ) {
    const textarea = textareaRef.current;

    if (!textarea) {
      onSaveValue(
        `${value}${value ? "\n" : ""}${prefix}${placeholder}${suffix}`,
      );
      return;
    }

    const selectionStart = textarea.selectionStart;
    const selectionEnd = textarea.selectionEnd;
    const selectedText =
      value.slice(selectionStart, selectionEnd) || placeholder;
    const nextValue =
      value.slice(0, selectionStart) +
      prefix +
      selectedText +
      suffix +
      value.slice(selectionEnd);

    onSaveValue(nextValue);

    requestAnimationFrame(() => {
      textarea.focus();
      const cursorPosition =
        selectionStart + prefix.length + selectedText.length + suffix.length;
      textarea.setSelectionRange(cursorPosition, cursorPosition);
    });
  }

  function applyTemplate() {
    const nextValue = value.trim()
      ? `${value.trimEnd()}\n\n${REFLECTION_TEMPLATE}`
      : REFLECTION_TEMPLATE;
    onSaveValue(nextValue);
    setActiveTab("edit");
  }

  return (
    <Card className="border-border/70 bg-card/90">
      <CardHeader className="gap-3">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
          <div className="flex items-start gap-3">
            <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
              <NotebookPen className="size-5" />
            </div>
            <div className="flex flex-col gap-1">
              <div className="flex flex-wrap items-center gap-2">
                <CardTitle className="text-lg">
                  Reflexão e sugestões de melhorias
                </CardTitle>
                <Badge variant="secondary" className="gap-1">
                  <Check className="size-3" />
                  Salvo automaticamente
                </Badge>
              </div>
              <CardDescription>
                Escreva sua reflexão do dia e propósitos de melhoria usando
                formatação em Markdown.
              </CardDescription>
            </div>
          </div>

          <div className="flex items-center gap-1.5">
            <Button
              type="button"
              size="sm"
              variant={activeTab === "edit" ? "default" : "outline"}
              onClick={() => setActiveTab("edit")}
            >
              <PencilLine className="size-3.5" />
              Editar
            </Button>
            <Button
              type="button"
              size="sm"
              variant={activeTab === "preview" ? "default" : "outline"}
              onClick={() => setActiveTab("preview")}
            >
              <Eye className="size-3.5" />
              Visualizar
            </Button>
          </div>
        </div>
      </CardHeader>

      <CardContent className="flex flex-col gap-3">
        {activeTab === "edit" ? (
          <>
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-border/70 bg-muted/25 p-1.5">
              <div className="flex flex-wrap items-center gap-1">
                <Button
                  type="button"
                  variant="ghost"
                  size="icon-sm"
                  aria-label="Inserir título"
                  onClick={() => insertMarkdownSnippet("## ", "", "Título")}
                >
                  <Heading2 className="size-4" />
                </Button>
                <Button
                  type="button"
                  variant="ghost"
                  size="icon-sm"
                  aria-label="Negrito"
                  onClick={() =>
                    insertMarkdownSnippet("**", "**", "texto em negrito")
                  }
                >
                  <Bold className="size-4" />
                </Button>
                <Button
                  type="button"
                  variant="ghost"
                  size="icon-sm"
                  aria-label="Itálico"
                  onClick={() =>
                    insertMarkdownSnippet("*", "*", "texto em itálico")
                  }
                >
                  <Italic className="size-4" />
                </Button>
                <Separator orientation="vertical" className="mx-1 h-4" />
                <Button
                  type="button"
                  variant="ghost"
                  size="icon-sm"
                  aria-label="Lista com marcadores"
                  onClick={() => insertMarkdownSnippet("- ", "", "Item")}
                >
                  <List className="size-4" />
                </Button>
                <Button
                  type="button"
                  variant="ghost"
                  size="icon-sm"
                  aria-label="Checklist de melhoria"
                  onClick={() =>
                    insertMarkdownSnippet("- [ ] ", "", "Propósito de melhoria")
                  }
                >
                  <ListChecks className="size-4" />
                </Button>
                <Button
                  type="button"
                  variant="ghost"
                  size="icon-sm"
                  aria-label="Citação"
                  onClick={() => insertMarkdownSnippet("> ", "", "Reflexão")}
                >
                  <Quote className="size-4" />
                </Button>
              </div>

              <Button
                type="button"
                variant="outline"
                size="xs"
                onClick={applyTemplate}
              >
                <Sparkles className="size-3" />
                Inserir modelo
              </Button>
            </div>

            <Textarea
              ref={textareaRef}
              value={value}
              onChange={(event) => onSaveValue(event.target.value)}
              placeholder="Escreva sua reflexão em Markdown... Ex.: ## Onde posso melhorar&#10;- [ ] Manter a calma nas conversas"
              className="min-h-48 resize-y font-mono text-sm leading-relaxed"
              aria-label="Texto de reflexão e sugestões de melhorias em Markdown"
            />
          </>
        ) : (
          <div className="min-h-48 rounded-xl border border-border/70 bg-muted/15 p-4 sm:p-5">
            <MarkdownPreview content={value} />
          </div>
        )}
      </CardContent>
    </Card>
  );
}
