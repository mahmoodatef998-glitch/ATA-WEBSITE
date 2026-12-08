import type { Article, Faq, L } from "../types";
import { mdbVsSmdbVsDb } from "./mdb-vs-smdb-vs-db";
import { formsOfSeparation } from "./forms-of-separation";
import { atsSizing } from "./ats-panel-sizing";
import { cableSizing } from "./cable-sizing-uae";

export const NEWS_PATH = "/news";
export const articlePath = (slug: string) => `${NEWS_PATH}/${slug}`;

/** Every git article, including ⚠️ drafts that wait for the owner's review. Order = display order on equal dates. */
export const allArticles: Article[] = [
  cableSizing,
  atsSizing,
  formsOfSeparation,
  mdbVsSmdbVsDb,
];

/** Public articles, newest first. A ⚠️ article stays out until `reviewedOn` is set. */
export const articles: Article[] = allArticles
  .filter((a) => !a.needsReview || Boolean(a.reviewedOn))
  .map((a, i) => ({ a, i }))
  .sort((x, y) => y.a.published.localeCompare(x.a.published) || x.i - y.i)
  .map(({ a }) => a);

export const articleBySlug = (slug: string) =>
  articles.find((a) => a.slug === slug);

/**
 * The one article a product page links to: one written about that page, else one about its
 * hub, else the newest. Keeps the "child → 1 article" internal-linking rule true as articles grow.
 */
export function articleFor(
  path: string,
  hubPath?: string,
): Article | undefined {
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
