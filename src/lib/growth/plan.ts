/**
 * The weekly article routine: where each calendar topic stands (live, scheduled, ⚠️ awaiting
 * review, todo), which todo topic to write next (Search Console demand first, after week 4), and
 * ideas from the latest snapshot (gaps with no matching page, quick wins at positions 4–15).
 */
import { allArticles, articlePath, isLive, uaeToday } from "@/content/articles";
import type { Article } from "@/content/types";
import { calendar, type CalendarItem } from "@/content/articles/calendar";
import { byQuery, quickWins, type SeoRow } from "@/lib/admin/gsc";
import { getRoutes } from "@/lib/routes";
import { MATCH_AT, bestMatch, indexPage, type IndexedPage, type Match } from "./match";
import { addDays } from "./snapshot";

/** Every page a query could land on: live pages, articles written but not live yet, and todo calendar topics. */
export function sitePages(now = new Date()): IndexedPage[] {
  const live = new Set(getRoutes({ now }).map((r) => r.path));
  const pages = getRoutes({ includeScheduled: true })
    // Topic pages only: home, contact, quote, news index and legal pages are not answers to a topic search.
    .filter((r) => r.index && !["home", "news", "legal"].includes(r.kind) && !["/contact", "/request-quote"].includes(r.path))
    .map((r) => {
      const texts = (["en", "ar"] as const).flatMap((l) => {
        const c = r.content?.[l];
        return [r.meta[l].title, ...(c ? [c.h1, c.navLabel, c.summary] : [])];
      });
      return indexPage(r.path, r.content?.en.navLabel ?? r.meta.en.title, texts, {
        status: live.has(r.path) ? "live" : "scheduled",
        priority: r.priority,
        hub: r.kind === "hub",
      });
    });
  const todo = calendar.filter((c) => !c.slug || !allArticles.some((a) => a.slug === c.slug));
  return [...pages, ...todo.map((c) => indexPage(`#${c.n}`, c.topic.replace(/^⚠️\s*/, ""), [c.topic, ...c.keywords], { status: "planned", priority: 0 }))];
}

export type Idea = SeoRow & { match: Match | null };

/**
 * From a snapshot (impressions ≥ `min` per query):
 * - gaps: no live page, scheduled article or planned topic covers the query → new content;
 * - planned: a scheduled article or todo topic covers it → demand for that topic.
 */
export function findIdeas(rows: SeoRow[], pages: IndexedPage[], min = 20) {
  const gaps: Idea[] = [];
  const planned: Idea[] = [];
  for (const r of byQuery(rows).filter((x) => x.impressions >= min)) {
    const match = bestMatch(r.query, pages);
    const row = { ...r, position: Math.round(r.position * 10) / 10, match };
    if (!match || match.score < MATCH_AT) gaps.push(row);
    else if (match.page.status !== "live") planned.push(row);
  }
  const order = (a: Idea, b: Idea) => b.impressions - a.impressions || a.position - b.position;
  return { gaps: gaps.sort(order), planned: planned.sort(order) };
}

export type PlanStatus = "live" | "scheduled" | "awaiting review" | "todo";
export type PlanRow = {
  item: CalendarItem;
  status: PlanStatus;
  article?: Article;
  date?: string;
  path?: string;
  /** Impressions of snapshot queries this topic would answer (todo and scheduled topics). */
  demand?: { impressions: number; queries: number };
};

export function calendarPlan(now = new Date(), ideas?: { planned: Idea[] }): PlanRow[] {
  const demand = new Map<string, { impressions: number; queries: number }>();
  for (const i of ideas?.planned ?? []) {
    const k = i.match!.page.path;
    const d = demand.get(k) ?? { impressions: 0, queries: 0 };
    d.impressions += i.impressions;
    d.queries += 1;
    demand.set(k, d);
  }
  return calendar.map((item) => {
    const article = item.slug ? allArticles.find((a) => a.slug === item.slug) : undefined;
    if (!article) return { item, status: "todo" as const, demand: demand.get(`#${item.n}`) };
    const path = articlePath(article.slug);
    const status: PlanStatus = article.needsReview && !article.reviewedOn ? "awaiting review" : isLive(article, now) ? "live" : "scheduled";
    return { item, status, article, date: article.published, path, demand: status === "live" ? undefined : demand.get(path) };
  });
}

/**
 * Todo topics in the order to write them. In the first four weeks of search data the calendar
 * order stands; after that, topics with more Search Console demand move up.
 */
export function nextTopics(plan: PlanRow[], weeksOfData: number): PlanRow[] {
  const todo = plan.filter((p) => p.status === "todo");
  if (weeksOfData < 4) return todo;
  return [...todo].sort((a, b) => (b.demand?.impressions ?? 0) - (a.demand?.impressions ?? 0) || a.item.n - b.item.n);
}

export type Routine = ReturnType<typeof buildRoutine>;

/** Monday's routine: what goes live this week, what waits for review, what to write next, and ideas. */
export function buildRoutine(input: { now: Date; rows: SeoRow[]; snapshotDate?: string; weeksOfData: number; dbAwaitingReview: string[] }) {
  const today = uaeToday(input.now);
  const weekEnd = addDays(today, 6);
  const pages = sitePages(input.now);
  const ideas = input.rows.length ? findIdeas(input.rows, pages) : { gaps: [], planned: [] };
  const plan = calendarPlan(input.now, ideas);
  const thisWeek = allArticles.filter((a) => (!a.needsReview || a.reviewedOn) && a.published >= today && a.published <= weekEnd);
  const upcoming = plan.filter((p) => p.status === "scheduled");
  const next = nextTopics(plan, input.weeksOfData);
  return {
    today,
    weekEnd,
    snapshotDate: input.snapshotDate,
    thisWeek,
    /** Nothing scheduled after this week: the next topic must be written now to keep one a week. */
    runwayEnds: !allArticles.some((a) => (!a.needsReview || a.reviewedOn) && a.published > weekEnd),
    upcoming,
    awaitingReview: [...plan.filter((p) => p.status === "awaiting review").map((p) => p.item.topic), ...input.dbAwaitingReview],
    next: next.slice(0, 3),
    gaps: ideas.gaps.slice(0, 8),
    quickWins: quickWins(input.rows, 20, 8),
    plan,
  };
}
