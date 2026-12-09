export type MarkdownInlineToken =
  | { type: "text"; content: string }
  | { type: "bold"; content: string }
  | { type: "italic"; content: string }
  | { type: "code"; content: string }
  | { type: "strike"; content: string };

const INLINE_PATTERN = /(\*\*[^*]+\*\*|~~[^~]+~~|`[^`]+`|\*[^*]+\*)/g;

export function parseMarkdownInline(text: string): MarkdownInlineToken[] {
  const tokens: MarkdownInlineToken[] = [];
  let lastIndex = 0;

  for (const match of text.matchAll(INLINE_PATTERN)) {
    const matchIndex = match.index ?? 0;

    if (matchIndex > lastIndex) {
      tokens.push({
        type: "text",
        content: text.slice(lastIndex, matchIndex),
      });
    }

    const segment = match[0];

    if (segment.startsWith("**") && segment.endsWith("**")) {
      tokens.push({ type: "bold", content: segment.slice(2, -2) });
    } else if (segment.startsWith("~~") && segment.endsWith("~~")) {
      tokens.push({ type: "strike", content: segment.slice(2, -2) });
    } else if (segment.startsWith("`") && segment.endsWith("`")) {
      tokens.push({ type: "code", content: segment.slice(1, -1) });
    } else if (segment.startsWith("*") && segment.endsWith("*")) {
      tokens.push({ type: "italic", content: segment.slice(1, -1) });
    }

    lastIndex = matchIndex + segment.length;
  }

  if (lastIndex < text.length) {
    tokens.push({
      type: "text",
      content: text.slice(lastIndex),
    });
  }

  return tokens;
}
