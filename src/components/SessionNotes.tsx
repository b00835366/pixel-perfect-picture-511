import type { ReactNode } from "react";
import type { Session } from "@/data/sessions";

// Keep source text intact; only turn its existing list markers into HTML lists.
function formatNotes(notes: string) {
  const lines = notes.split("\n");
  const blocks: ReactNode[] = [];
  let i = 0;
  while (i < lines.length) {
    const line = lines[i] ?? "";
    if (!line.trim()) { i++; continue; }
    if (line.startsWith("PART ")) {
      blocks.push(<h3 key={i} className="font-display mt-12 text-3xl md:text-4xl">{line}</h3>);
      i++;
    } else if (/^[a-z]\. /.test(line)) {
      blocks.push(<h4 key={i} className="font-display mt-8 text-2xl">{line}</h4>);
      i++;
    } else if (line.startsWith("- ")) {
      const start = i;
      const items: ReactNode[] = [];
      while (lines[i]?.startsWith("- ")) {
        const text = (lines[i] ?? "").slice(2);
        const key = i++;
        const children: ReactNode[] = [];
        while (lines[i]?.startsWith("  - ")) {
          children.push(<li key={i}>{(lines[i] ?? "").slice(4)}</li>);
          i++;
        }
        items.push(<li key={key}>{text}{children.length > 0 && <ul className="mt-2 list-disc space-y-2 pl-6">{children}</ul>}</li>);
      }
      blocks.push(<ul key={start} className="mt-4 list-disc space-y-3 pl-6">{items}</ul>);
    } else if (/^\d+\. /.test(line)) {
      const start = i;
      const items: ReactNode[] = [];
      while (/^\d+\. /.test(lines[i] ?? "")) {
        items.push(<li key={i}>{lines[i]}</li>);
        i++;
      }
      blocks.push(<ol key={start} className="mt-4 list-none space-y-3">{items}</ol>);
    } else {
      blocks.push(<p key={i} className="mt-4">{line}</p>);
      i++;
    }
  }
  return blocks;
}

export function SessionNotes({ session }: { session: Session }) {
  if (!session.notes) return null;
  return (
    <section aria-label={`${session.title} session notes`} className="mx-auto max-w-4xl border-t border-ink py-12 md:py-16">
      <p className="label">Session notes</p>
      <h2 className="font-display mt-4 text-4xl md:text-5xl">{session.title}</h2>
      <p className="label mt-4">{session.description}</p>
      <p className="mt-2">{session.speaker}</p>
      <div className="mt-8 leading-relaxed break-words">{formatNotes(session.notes)}</div>
    </section>
  );
}