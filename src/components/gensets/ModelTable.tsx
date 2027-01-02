import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";
import { datasheetPath, fmt, modelPath, type Genset } from "@/lib/gensets";

const t = (l: Locale, en: string, ar: string) => (l === "en" ? en : ar);

/** Every model of one engine family, linked to its page and datasheet. Server-rendered, no JS. */
export function ModelTable({ locale: l, models, caption, id = "models" }: { locale: Locale; models: Genset[]; caption: string; id?: string }) {
  return (
    <section id={id} aria-labelledby={`${id}-h`} className="not-prose mt-10">
      <h2 id={`${id}-h`} className="text-2xl font-bold text-heading">{caption}</h2>
      <p className="mt-2 text-sm text-muted">
        {t(l, "Ratings at 0.8 pf; 400/230 V, 50 Hz unless marked 60 Hz. Fuel at 100% of prime.", "القدرات عند معامل قدرة 0.8؛ 400/230 فولت و50 هرتز ما لم يُذكر 60 هرتز. الوقود عند 100% من القدرة الأساسية.")}
      </p>
      {/* relative: the sr-only datasheet labels are absolutely positioned; without a positioned scroller they escape
          it and widen the page on phones (the browser then zooms the whole page out). */}
      <div tabIndex={0} role="region" aria-label={caption} className="relative mt-4 overflow-x-auto rounded-card border border-border focus-visible:outline-2 focus-visible:outline-brand-500">
        <table className="w-full min-w-[40rem] border-collapse text-start text-sm">
          <thead>
            <tr className="border-b border-border bg-surface">
              <th scope="col" className="px-4 py-2.5 text-start font-semibold">{t(l, "Model", "الطراز")}</th>
              <th scope="col" className="px-4 py-2.5 text-start font-semibold">{t(l, "Prime kVA / kWe", "أساسي ك.ف.أ / كيلوواط")}</th>
              <th scope="col" className="px-4 py-2.5 text-start font-semibold">{t(l, "Standby kVA", "احتياطي ك.ف.أ")}</th>
              <th scope="col" className="px-4 py-2.5 text-start font-semibold">{t(l, "Engine", "المحرك")}</th>
              <th scope="col" className="px-4 py-2.5 text-start font-semibold">{t(l, "Fuel L/h", "الوقود لتر/ساعة")}</th>
              <th scope="col" className="px-4 py-2.5 text-start font-semibold">{t(l, "Datasheet", "نشرة البيانات")}</th>
            </tr>
          </thead>
          <tbody>
            {models.map((g) => (
              <tr key={g.slug} className="border-b border-border last:border-0 even:bg-surface/40">
                <th scope="row" className="px-4 py-2.5 text-start font-semibold">
                  <Link href={modelPath(g)} dir="ltr" className="text-primary hover:underline">{g.code}</Link>
                  {g.hz === 60 && <span className="ms-2 rounded bg-volt-400/20 px-1.5 py-0.5 text-xs font-semibold text-volt-600 dark:text-volt-400">60 Hz</span>}
                </th>
                <td className="px-4 py-2.5 tabular-nums" dir="ltr">{fmt(g.prime.kva)} / {fmt(g.prime.kw)}</td>
                <td className="px-4 py-2.5 tabular-nums" dir="ltr">{fmt(g.standby.kva)}</td>
                <td className="px-4 py-2.5" dir="ltr">{g.engine.model}{g.engine.cooling === "air" ? t(l, " (air-cooled)", " (هوائي)") : ""}</td>
                <td className="px-4 py-2.5 tabular-nums" dir="ltr">{g.fuelLph ? fmt(g.fuelLph.p100) : "–"}</td>
                <td className="px-4 py-2.5">
                  <a href={datasheetPath(g)} className="text-primary hover:underline">
                    PDF<span className="sr-only"> {t(l, `datasheet, ${g.code}`, `نشرة بيانات ${g.code}`)}</span>
                  </a>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
