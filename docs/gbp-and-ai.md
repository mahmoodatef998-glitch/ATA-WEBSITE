# Google Business Profile and AI-assistant visibility

Goal: ATA shows up when someone searches Google Maps or asks ChatGPT, Claude, Gemini or Perplexity for a
generator, ATS or switchgear supplier in the UAE. The facts below come from `src/lib/site.ts`. Keep every
listing identical to them: name, address, phone and hours.

## 1. Google Business Profile

**Before you start: the address.** Google only shows an address that customers can visit, with staff
present during the listed hours. If customers can visit Saif Suite X4-57 (by appointment counts), list the
address. If they can't, set it up as a **service-area business**: hide the address and list Sharjah, Dubai,
Abu Dhabi, Ajman, Ras Al Khaimah, Umm Al Quwain and Fujairah. A virtual-office address gets profiles suspended.

| Field | Value |
|---|---|
| Name | `ATA` (only the brand, no keywords; adding keywords is a suspension risk) |
| Primary category | Electrical equipment supplier |
| Extra categories | Generator shop · Electrical supply store · Industrial equipment supplier (pick the closest names Google offers) |
| Phone | +971 50 940 3180 |
| Website | `https://<canonical host>/en?utm_source=google&utm_medium=organic&utm_campaign=gbp` |
| Hours | Monday to Saturday, 8:00 am to 8:00 pm, Sunday closed |
| WhatsApp / chat | +971 50 229 6962 |

**Description** (the profile holds one; English reaches more buyers. Max 750 characters, no links or prices):

> ATA supplies diesel generating sets from 9 to 2,290 kVA with Cummins, Perkins, Baudouin, Kubota and Lister
> Petter engines. We also design, supply and integrate LV switchgear and control panels: ATS, AMF and
> synchronizing panels, MDB, SMDB, MCC and capacitor banks. And we supply power, control and fire-resistant cables.
> One team sizes the generator, its changeover panel and the cables to your load list, so the package arrives
> matched. Based in SAIF Zone, Sharjah, ATA serves projects across the UAE and exports to the Middle East and
> Asia. Send your BOQ, SLD or load list for a quotation. English and Arabic spoken.

Arabic version (for Arabic posts and other listings):

> تورّد ATA مجموعات توليد ديزل من 9 إلى 2,290 ك.ف.أ بمحركات كمنز وبيركنز وبودوان وكوبوتا وليستر بيتر، وتصمّم
> وتورّد وتدمج لوحات الجهد المنخفض ولوحات التحكم: لوحات ATS وAMF والتزامن، ولوحات MDB وSMDB وMCC وبنوك المكثفات،
> كما نورّد كابلات القوى والتحكم والكابلات المقاومة للحريق. يحدد فريق واحد مقاس المولد ولوحة التحويل والكابلات حسب
> قائمة الأحمال لتصلك المنظومة متوافقة. مقرنا في سيف زون بالشارقة، ونخدم المشاريع في كل الإمارات ونصدّر إلى الشرق
> الأوسط وآسيا. أرسل جدول الكميات أو المخطط أو قائمة الأحمال لعرض سعر.

**Services:**
- Diesel generator supply (9–2,290 kVA)
- ATS panels
- AMF panels
- Synchronizing panels
- MDB / SMDB panels
- MCC panels
- Capacitor banks (APFC)
- Control panels
- Power and control cables
- Generator + changeover + cable package

**Products:** add one product per engine family (Cummins, Perkins, Baudouin, Kubota, Lister Petter) and one each
for ATS, AMF and MDB. Each links to its page on the site with the UTM above. Leave the price empty. Use real photos.

**Photos (10 or more, all real):**
- logo and cover
- panels in the workshop
- generator deliveries
- the office entrance
- the team

Stock images lower trust and can be removed by Google.

**Posts:** one a week. Reuse each new article from `docs/content-calendar.md` as a short post with a "Learn more"
button. Alternate English and Arabic.

**Reviews** (the biggest local ranking factor). After every delivery, send this on WhatsApp with the profile's review link:

> EN: Thank you for choosing ATA. If the delivery went well, a short Google review helps other contractors find us: <link>
>
> AR: شكراً لاختيارك ATA. لو كانت التجربة جيدة، تقييم قصير على Google يساعد المقاولين الآخرين في الوصول إلينا: <link>

Reply to every review within 48 hours, in the reviewer's language. Never offer anything in return for a review.

**After verification:** paste the profile's share link into `site.gbpUrl` in `src/lib/site.ts`. That adds the
contact-page card, the footer link and `sameAs`/`hasMap` in the JSON-LD, and closes the `gbp` launch item.

## 2. AI assistants (ChatGPT, Claude, Gemini, Perplexity)

**Already on the site:**
- `/llms.txt`: a plain-text map of every page with the company facts.
- `robots.txt` names the AI search crawlers and allows them:
  - OpenAI: OAI-SearchBot, ChatGPT-User, GPTBot
  - Anthropic: ClaudeBot, Claude-SearchBot, Claude-User
  - PerplexityBot, Google-Extended, Applebot-Extended, Bingbot
- Organization / LocalBusiness JSON-LD with address, hours, areas served (UAE, Middle East, Asia), sales contact,
  languages and topics.
- Every page opens with a direct answer and has 3–7 FAQs. That's the format assistants quote.
- 160 model pages with datasheet PDFs, so a question like "500 kVA Cummins generator UAE" has an exact page to cite.

**Owner actions, in order of impact:**
1. **Bing Webmaster Tools** (`docs/launch.md` §4). ChatGPT search and Copilot draw on Bing's index. Verify the
   site, submit the sitemap and run IndexNow.
2. **Google Business Profile + reviews** (section 1). Gemini and Google's AI Overviews lean on it for local answers.
3. **Company pages with the same NAP and description:**
   - LinkedIn (the strongest B2B entity signal)
   - Facebook
   - Instagram

   Add each URL to `site.sameAs`.
4. **3–5 UAE business directories.** Use exactly the same name, address, phone and hours. A mismatch is worse than no listing.
5. **Mentions on other sites:**
   - supplier listings
   - project case studies with the client's permission
   - industry associations

   Assistants trust what others say about ATA more than what ATA says.
6. **Monthly check.** Ask each assistant the questions below and note whether ATA appears and which page it cites:
   - "diesel generator supplier in Sharjah"
   - "who supplies ATS panels in the UAE"
   - "500 kVA generator supplier UAE"
   - "مورد مولدات ديزل في الشارقة"
   - "لوحة ATS في الإمارات"
