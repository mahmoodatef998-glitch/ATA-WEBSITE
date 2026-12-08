import type { TopicPage } from "@/content/types";
import { plain } from "./autolink";

/** Plain text of a long-form page, for word counts and llms.txt. */
export function pageText(p: TopicPage): string {
  const parts: string[] = [p.h1, p.intro];
  for (const s of p.sections) {
    parts.push(s.heading, ...(s.paragraphs ?? []), ...(s.bullets ?? []));
    if (s.table) parts.push(s.table.caption, ...s.table.head, ...s.table.rows.flat(), s.table.note ?? "");
    parts.push(...(s.outro ?? []));
  }
  if (p.rfq) parts.push(p.rfq.heading, ...p.rfq.items);
  for (const f of p.faqs) parts.push(f.q, f.a);
  // Inline [label](/path) links count as their label only.
  return plain(parts.join(" "));
}
