import type { Article, Faq, L } from "../types";
import { mdbVsSmdbVsDb } from "./mdb-vs-smdb-vs-db";
import { formsOfSeparation } from "./forms-of-separation";
import { atsSizing } from "./ats-panel-sizing";
import { cableSizing } from "./cable-sizing-uae";
import { xlpeVsPvc } from "./xlpe-vs-pvc-armoured";
import { amfAtsSync } from "./amf-ats-sync-panels";
import { panelRfqChecklist } from "./panel-rfq-checklist";

export const NEWS_PATH = "/news";
export const articlePath = (slug: string) => `${NEWS_PATH}/${slug}`;

/**
 * Every git article: live, scheduled (future `published`, UAE date) and ⚠️ drafts that wait for the
 * owner's review. Order = display order on equal dates.
 */
export const allArticles: Article[] = [
  panelRfqChecklist,
  amfAtsSync,
  xlpeVsPvc,
  cableSizing,
  atsSizing,
  formsOfSeparation,
  mdbVsSmdbVsDb,
];

/** Today's date in the UAE (UTC+4, no DST) as YYYY-MM-DD: the day a scheduled article goes live. */
export const uaeToday = (now = new Date()) => new Date(now.getTime() + 4 * 36e5).toISOString().slice(0, 10);

/**
 * Public on `now`: its `published` date has come (UAE time) and, for a ⚠️ article, the owner's
 * review is recorded. Pages render per request, so a scheduled article appears on its date
 * without a deploy (the daily cron then pings IndexNow).
 */
export const isLive = (a: Article, now = new Date()) =>
  (!a.needsReview || Boolean(a.reviewedOn)) && a.published <= uaeToday(now);

const newestFirst = (list: Article[]) =>
  list
    .map((a, i) => ({ a, i }))
    .sort((x, y) => y.a.published.localeCompare(x.a.published) || x.i - y.i)
    .map(({ a }) => a);

/** Public articles on `now`, newest first. */
export const liveArticles = (now = new Date()) => newestFirst(allArticles.filter((a) => isLive(a, now)));

/** Written and reviewed, waiting for their date (oldest first). */
export const scheduledArticles = (now = new Date()) =>
  newestFirst(allArticles.filter((a) => (!a.needsReview || a.reviewedOn) && !isLive(a, now))).reverse();

export const articleBySlug = (slug: string, now = new Date()) =>
  liveArticles(now).find((a) => a.slug === slug);

/** Any git article (live, scheduled or ⚠️ draft): database articles may not reuse these slugs. */
export const isGitSlug = (slug: string) => allArticles.some((a) => a.slug === slug);

/**
 * The one article a product page links to: one written about that page, else one about its
 * hub, else the newest. Keeps the "child → 1 article" internal-linking rule true as articles grow.
 */
export function articleFor(path: string, hubPath?: string, now = new Date()): Article | undefined {
  const articles = liveArticles(now);
  return (
    articles.find((a) => a.related[0] === path) ??
    articles.find((a) => a.related.includes(path)) ??
    (hubPath ? articles.find((a) => a.related.includes(hubPath)) : undefined) ??
    articles[0]
  );
}

/** Copy for the /news index (its meta lives in pageMeta.news). */
export const newsPage: L<{
  h1: string;
  intro: string;
  empty: string;
  faqs: Faq[];
}> = {
  en: {
    h1: "Articles and guides on switchgear, panels and cables",
    intro:
      "Plain-language guides for consultants, contractors and facility teams in the UAE: how LV boards fit together, how to size ATS panels and cables, and what to put in an RFQ so quotations come back comparable.",
    empty: "New articles are on the way.",
    faqs: [
      {
        q: "Who writes these articles?",
        a: "They are written by the ATA team from everyday enquiry and design work on LV switchgear, control panels and cables. Standards are named so you can check the source; prices are never published.",
      },
      {
        q: "Can I use the tables in a design?",
        a: "Use them to check orders of magnitude and to prepare an enquiry. Final ratings, cable sizes and protection settings must come from the project's design engineer and the manufacturer's data for the equipment selected.",
      },
      {
        q: "Can you answer a question that is not covered here?",
        a: "Yes. Send the question with your drawings or BOQ through the quote form, WhatsApp or email, and we will reply with what we need to answer it properly.",
      },
    ],
  },
  ar: {
    h1: "مقالات وأدلة عن اللوحات الكهربائية والكابلات",
    intro:
      "أدلة بلغة واضحة للاستشاريين والمقاولين وفرق الصيانة في الإمارات: كيف تترابط لوحات الجهد المنخفض، وكيف تحدد مقاس لوحة ATS والكابل، وماذا تكتب في طلب عرض السعر لتصلك عروض قابلة للمقارنة.",
    empty: "مقالات جديدة قريباً.",
    faqs: [
      {
        q: "من يكتب هذه المقالات؟",
        a: "يكتبها فريق ATA من واقع العمل اليومي على استفسارات وتصميم لوحات الجهد المنخفض ولوحات التحكم والكابلات. نذكر اسم المواصفة لتعود إلى المصدر، ولا ننشر أي أسعار.",
      },
      {
        q: "هل يمكنني استخدام الجداول في التصميم؟",
        a: "استخدمها لمراجعة الأرقام التقريبية وتجهيز طلب عرض السعر. أما القيم النهائية للقواطع ومقاسات الكابلات وإعدادات الحماية فتأتي من مهندس التصميم في المشروع ومن بيانات الشركة المصنعة للمعدات المختارة.",
      },
      {
        q: "هل تجيبون عن سؤال غير موجود هنا؟",
        a: "نعم. أرسل سؤالك مع المخططات أو جدول الكميات عبر نموذج عرض السعر أو واتساب أو البريد الإلكتروني، وسنرد بما نحتاجه للإجابة بدقة.",
      },
    ],
  },
};
