import { getRoutes } from "@/lib/routes";
import { urlFor } from "@/lib/seo";
import { SITE_URL, hoursText, site } from "@/lib/site";

export const dynamic = "force-static";

/** llms.txt: a plain-text map of the site for AI assistants (facts from site.ts only). */
export function GET() {
  const routes = getRoutes().filter((r) => r.index);
  const line = (path: string) => {
    const r = routes.find((x) => x.path === path)!;
    return `- [${r.meta.en.title}](${urlFor("en", path)}): ${r.meta.en.description}`;
  };
  const group = (pred: (p: string) => boolean) => routes.filter((r) => pred(r.path)).map((r) => line(r.path)).join("\n");
  const body = `# ${site.brand} (${site.legalName.en})

> ${site.brand} is a SAIF Zone, Sharjah (UAE) company: supply of ATA diesel generating sets (engines and alternators by the brands named on each model), design, supply and integration of LV switchgear and control panels (ATS, AMF, synchronizing, MDB), and supply of power, control and fire-resistant cables for projects across the UAE, with export to the ${site.scope.exportMarkets.join(" and ")}. SAIF Zone Commercial Licence No. ${site.licence.number}.

- Address: ${site.address.street.en}, ${site.address.city.en}, ${site.address.country.en}, P.O. Box ${site.address.poBox}
- Phone: ${site.phone.display}
- WhatsApp: ${site.whatsapp.display}
- Working hours: ${hoursText("en") ?? "on request"} (UAE time, GMT+4)
- Email: ${site.email.sales} (quotations), ${site.email.general} (general)
- Languages: English, Arabic (every page exists at /en/... and /ar/...)
- Markets: United Arab Emirates (all emirates); export to the ${site.scope.exportMarkets.join(" and ")}
- Prices are not published; quotations are issued on request.

## Diesel generators
${group((p) => p.startsWith("/generators") && p.split("/").length <= 3)}

## Generator models (datasheet PDF at ${SITE_URL}/datasheets/<MODEL>.pdf)
${routes.filter((r) => r.kind === "model").map((r) => line(r.path)).join("\n")}

## Switchgear & control panels
${group((p) => p.startsWith("/switchgear"))}

## Cables & wires
${group((p) => p.startsWith("/cables"))}

## Tools
${group((p) => p.startsWith("/tools"))}

## Articles
${group((p) => p.startsWith("/news/"))}

## Company
${group((p) => ["/", "/about", "/contact", "/request-quote"].includes(p))}
`;
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "public, max-age=3600" } });
}
