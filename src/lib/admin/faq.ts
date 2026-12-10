/** FAQ pairs are edited as plain text: "Q: …" lines followed by "A: …" lines, blank line between pairs. */
import type { Faq } from "./content";

export function parseFaqText(text: string, max = 7): Faq[] {
  const out: Faq[] = [];
  let cur: Faq | null = null;
  for (const raw of text.replace(/\r\n?/g, "\n").split("\n")) {
    const line = raw.trim();
    const q = /^(?:q|س)\s*[:：]\s*(.+)$/i.exec(line);
    const a = /^(?:a|ج)\s*[:：]\s*(.+)$/i.exec(line);
    if (q) {
      if (cur?.q && cur.a) out.push(cur);
      cur = { q: q[1].slice(0, 300), a: "" };
    } else if (a && cur) cur.a = a[1].slice(0, 1500);
    else if (line && cur?.a) cur.a = `${cur.a} ${line}`.slice(0, 1500);
  }
  if (cur?.q && cur.a) out.push(cur);
  return out.slice(0, max);
}

export const faqToText = (faqs: Faq[] | null | undefined) => (faqs ?? []).map((f) => `Q: ${f.q}\nA: ${f.a}`).join("\n\n");
