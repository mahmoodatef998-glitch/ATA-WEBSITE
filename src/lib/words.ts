const ARABIC = /[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF\uFB50-\uFDFF\uFE70-\uFEFF]/;

/**
 * Splits a heading into words for the word-by-word reveal (Words in components/ui/primitives).
 * In Arabic text, consecutive Latin words (e.g. "Schneider Electric") stay in one piece: as
 * separate inline-blocks they would be laid out right to left and read in reverse order.
 */
export function splitWords(text: string): string[] {
  const words = text.split(" ");
  if (!ARABIC.test(text)) return words;
  const out: string[] = [];
  for (const w of words) {
    const last = out.length - 1;
    if (last >= 0 && !ARABIC.test(w) && !ARABIC.test(out[last])) out[last] += ` ${w}`;
    else out.push(w);
  }
  return out;
}
