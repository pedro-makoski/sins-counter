import { CheckSquare, Square } from "lucide-react";
import { Separator } from "@/components/ui/separator";
import { parseMarkdownBlocks } from "@/utils/funcs/exames/parseMarkdownBlocks";
import { parseMarkdownInline } from "@/utils/funcs/exames/parseMarkdownInline";

interface MarkdownPreviewProps {
  content: string;
}

function InlineMarkdownText({ text }: { text: string }) {
  const tokens = parseMarkdownInline(text);

  return (
    <>
      {tokens.map((token, index) => {
        if (token.type === "bold") {
          return (
            <strong key={index} className="font-semibold text-foreground">
              {token.content}
            </strong>
          );
        }

        if (token.type === "italic") {
          return (
            <em key={index} className="italic">
              {token.content}
            </em>
          );
        }

        if (token.type === "code") {
          return (
            <code
              key={index}
              className="rounded bg-muted px-1.5 py-0.5 font-mono text-xs text-foreground"
            >
              {token.content}
            </code>
          );
        }

        if (token.type === "strike") {
          return (
            <del key={index} className="text-muted-foreground line-through">
              {token.content}
            </del>
          );
        }

        return <span key={index}>{token.content}</span>;
      })}
    </>
  );
}

export function MarkdownPreview({ content }: MarkdownPreviewProps) {
  const blocks = parseMarkdownBlocks(content);

  if (blocks.length === 0) {
    return (
      <p className="text-sm text-muted-foreground">
        Sua reflexão em Markdown aparecerá formatada aqui assim que você começar
        a escrever.
      </p>
    );
  }

  return (
    <div className="flex flex-col gap-3 text-sm leading-relaxed text-foreground">
      {blocks.map((block, index) => {
        if (block.type === "divider") {
          return <Separator key={index} className="my-1" />;
        }

        if (block.type === "heading") {
          if (block.level === 1) {
            return (
              <h2
                key={index}
                className="text-xl font-semibold tracking-tight text-foreground"
              >
                <InlineMarkdownText text={block.text} />
              </h2>
            );
          }

          if (block.level === 2) {
            return (
              <h3
                key={index}
                className="text-base font-semibold tracking-tight text-foreground"
              >
                <InlineMarkdownText text={block.text} />
              </h3>
            );
          }

          return (
            <h4
              key={index}
              className="text-sm font-semibold tracking-tight text-foreground"
            >
              <InlineMarkdownText text={block.text} />
            </h4>
          );
        }

        if (block.type === "blockquote") {
          return (
            <blockquote
              key={index}
              className="border-l-2 border-primary/60 pl-3.5 text-muted-foreground italic"
            >
              <InlineMarkdownText text={block.text} />
            </blockquote>
          );
        }

        if (block.type === "unordered-list") {
          return (
            <ul key={index} className="flex list-disc flex-col gap-1 pl-5">
              {block.items.map((item, itemIndex) => (
                <li key={itemIndex}>
                  <InlineMarkdownText text={item} />
                </li>
              ))}
            </ul>
          );
        }

        if (block.type === "ordered-list") {
          return (
            <ol key={index} className="flex list-decimal flex-col gap-1 pl-5">
              {block.items.map((item, itemIndex) => (
                <li key={itemIndex}>
                  <InlineMarkdownText text={item} />
                </li>
              ))}
            </ol>
          );
        }

        if (block.type === "checklist") {
          return (
            <ul key={index} className="flex flex-col gap-1.5">
              {block.items.map((item, itemIndex) => (
                <li key={itemIndex} className="flex items-start gap-2">
                  {item.checked ? (
                    <CheckSquare className="mt-0.5 size-4 shrink-0 text-primary" />
                  ) : (
                    <Square className="mt-0.5 size-4 shrink-0 text-muted-foreground" />
                  )}
                  <span
                    className={
                      item.checked ? "text-muted-foreground line-through" : ""
                    }
                  >
                    <InlineMarkdownText text={item.text} />
                  </span>
                </li>
              ))}
            </ul>
          );
        }

        return (
          <p key={index} className="text-foreground/90">
            <InlineMarkdownText text={block.text} />
          </p>
        );
      })}
    </div>
  );
}
