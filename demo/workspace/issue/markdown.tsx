import React, { ReactNode } from "react";

// Only http and https become links, so a description cannot run a script.
const INLINE =
  /\*\*(.+?)\*\*|`([^`]+)`|\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)|(https?:\/\/[^\s<>)]*[^\s<>).,;:!?])/g;

function inline(text: string): ReactNode[] {
  const parts: ReactNode[] = [];
  let end = 0;
  for (const match of text.matchAll(INLINE)) {
    const [all, bold, code, label, url, bare] = match;
    const key = match.index!;
    parts.push(text.slice(end, key));
    end = key + all.length;
    if (bold) parts.push(<strong key={key}>{inline(bold)}</strong>);
    else if (code) parts.push(<code key={key}>{code}</code>);
    else {
      parts.push(
        <a key={key} href={url ?? bare} target="_blank" rel="noreferrer">
          {label ?? bare}
        </a>
      );
    }
  }
  parts.push(text.slice(end));
  return parts;
}

const BULLET = /^\s*[-*]\s+/;
const NUMBER = /^\s*\d+[.)]\s+/;

export function Markdown({ text }: { text: string }) {
  const blocks: { type: "p" | "ul" | "ol"; lines: string[] }[] = [];
  let open = false;
  for (const line of text.split(/\r?\n/)) {
    if (!line.trim()) {
      open = false;
      continue;
    }
    const type = BULLET.test(line) ? "ul" : NUMBER.test(line) ? "ol" : "p";
    const last = blocks[blocks.length - 1];
    const content = type === "p" ? line : line.replace(type === "ul" ? BULLET : NUMBER, "");
    if (open && last?.type === type) last.lines.push(content);
    else blocks.push({ type, lines: [content] });
    open = true;
  }
  return (
    <div className="issue-markdown">
      {blocks.map(({ type: Tag, lines }, i) => (
        <Tag key={i}>
          {Tag === "p"
            ? inline(lines.join("\n"))
            : lines.map((line, j) => <li key={j}>{inline(line)}</li>)}
        </Tag>
      ))}
    </div>
  );
}
