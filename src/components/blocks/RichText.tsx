import { Link } from "@/i18n/navigation";
import type { Seg } from "@/lib/autolink";

/** Text with its explicit and auto-linked terms (see lib/autolink). Site paths go through the locale-aware Link. */
export function RichText({ segs }: { segs: Seg[] }) {
  return (
    <>
      {segs.map((s, i) =>
        typeof s === "string" ? (
          s
        ) : s.href.startsWith("/") ? (
          <Link key={i} href={s.href} data-autolink={s.auto ? "" : undefined}>
            {s.text}
          </Link>
        ) : (
          <a key={i} href={s.href} rel="noopener noreferrer" target="_blank">
            {s.text}
          </a>
        ),
      )}
    </>
  );
}
