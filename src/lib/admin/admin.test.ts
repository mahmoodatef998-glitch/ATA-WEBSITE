import { describe, expect, it } from "vitest";
import { strToU8, zipSync } from "fflate";
import { SESSION_TTL_S, safeNext, signSession, verifySession } from "./session";
import { cleanTerm, pgQuote, searchOr } from "./query";
import { csvCell, parseCsv } from "./csv";
import { readXlsx, XlsxError } from "./xlsx";
import { parseAmount, parseDate, parsePriceRows } from "./price-import";
import { gaps, parseGscCsv, quickWins, totals } from "./gsc";
import { change, leadSource, perDay } from "./report";
import { renderMarkdown } from "@/lib/markdown";

const SECRET = "x".repeat(40);

describe("admin session", () => {
  it("accepts a fresh token and rejects tampering, other secrets and expiry", async () => {
    const now = Date.UTC(2026, 11, 8, 10);
    const t = await signSession("owner", SECRET, now);
    expect((await verifySession(t, SECRET, now))?.u).toBe("owner");
    expect(await verifySession(t, "y".repeat(40), now)).toBeNull();
    const [body, sig] = t.split(".");
    const forged = btoa(JSON.stringify({ u: "owner", iat: now / 1000, exp: now / 1000 + 9e6 })).replace(/=+$/, "");
    expect(await verifySession(`${forged}.${sig}`, SECRET, now)).toBeNull();
    expect(await verifySession(`${body}.${sig}x`, SECRET, now)).toBeNull();
    expect(await verifySession(`${body}.${sig}.x`, SECRET, now)).toBeNull();
    expect(await verifySession(t, SECRET, now + SESSION_TTL_S * 1000 + 1)).toBeNull();
    expect(await verifySession(undefined, SECRET, now)).toBeNull();
    expect(await verifySession(t, null, now)).toBeNull();
  });

  it("only redirects to admin paths after login", () => {
    expect(safeNext("/admin/leads?status=new")).toBe("/admin/leads?status=new");
    for (const bad of ["https://evil.com", "//evil.com", "/en", "/admin/../en", "/adminx", null, "/admin\\evil"]) {
      expect(safeNext(bad)).toBe("/admin");
    }
  });
});

describe("PostgREST query helpers", () => {
  it("quotes and strips wildcards from search terms", () => {
    expect(pgQuote('a"b\\c')).toBe('"a\\"b\\\\c"');
    expect(cleanTerm("  50*% kva\u0000 ")).toBe("50 kva");
    expect(decodeURIComponent(searchOr(["name", "email"], "acme, (llc)"))).toBe('or=(name.ilike."*acme, (llc)*",email.ilike."*acme, (llc)*")');
    expect(searchOr(["name"], "  ")).toBe("");
  });
});

describe("CSV", () => {
  it("parses quotes, escaped quotes, CRLF, BOM and semicolons", () => {
    expect(parseCsv('﻿sku,desc\r\nA1,"MCB 2P, 16A ""C"""\r\n\r\nB2,plain\n')).toEqual([
      ["sku", "desc"],
      ["A1", 'MCB 2P, 16A "C"'],
      ["B2", "plain"],
    ]);
    expect(parseCsv("a;b\n1;2")).toEqual([["a", "b"], ["1", "2"]]);
  });
  it("neutralises formulas on export", () => {
    expect(csvCell("=HYPERLINK(1)")).toBe("'=HYPERLINK(1)");
    expect(csvCell('a,"b"')).toBe('"a,""b"""');
  });
});

function xlsx(sheet: string, shared?: string) {
  return zipSync({
    "xl/workbook.xml": strToU8('<workbook><sheets><sheet name="Prices" sheetId="1" r:id="rId1"/></sheets></workbook>'),
    "xl/_rels/workbook.xml.rels": strToU8('<Relationships><Relationship Id="rId1" Type="ws" Target="worksheets/sheet1.xml"/></Relationships>'),
    "xl/worksheets/sheet1.xml": strToU8(`<worksheet><sheetData>${sheet}</sheetData></worksheet>`),
    ...(shared ? { "xl/sharedStrings.xml": strToU8(`<sst>${shared}</sst>`) } : {}),
  });
}

describe("XLSX", () => {
  it("reads shared, inline, rich and numeric cells and keeps column gaps", () => {
    const bytes = xlsx(
      '<row r="1"><c r="A1" t="s"><v>0</v></c><c r="C1" t="s"><v>1</v></c></row>' +
        '<row r="2"><c r="A2" t="inlineStr"><is><t>LS-01</t></is></c><c r="B2"><v>12.5</v></c><c r="C2" t="s"><v>2</v></c></row>',
      "<si><t>SKU</t></si><si><t>Description</t></si><si><r><t>MCCB </t></r><r><t>&amp; shunt</t></r></si>",
    );
    expect(readXlsx(bytes)).toEqual([
      ["SKU", "", "Description"],
      ["LS-01", "12.5", "MCCB & shunt"],
    ]);
  });
  it("rejects files that are not xlsx", () => {
    expect(() => readXlsx(strToU8("not a zip"))).toThrow(XlsxError);
  });
});

describe("price import", () => {
  it("maps headers, validates rows and reports errors with row numbers", () => {
    const r = parsePriceRows([
      ["Item Code", "Brand", "Description", "Unit", "Cost", "Selling Price", "Currency", "Valid Until"],
      ["SE-1", "Schneider Electric", "MCB 1P 16A", "pc", "10.5", "AED 1,234.50", "", "31/12/2026"],
      ["", "ABB", "No code", "", "", "", "", ""],
      ["SE-1", "Schneider Electric", "Duplicate", "", "", "", "", ""],
      ["AB-2", "ABB", "Bad price", "", "", "abc", "usd", "2026-02-30"],
      ["AB-3", "ABB", "Serial date", "", "", "5", "usd", "46387"],
    ]);
    expect(r.missing).toEqual([]);
    expect(r.items.map((i) => [i.sku, i.price, i.currency, i.valid_until])).toEqual([
      ["SE-1", 1234.5, "AED", "2026-12-31"],
      ["AB-3", 5, "USD", "2026-12-31"],
    ]);
    expect(r.errors.map((e) => e.row)).toEqual([3, 4, 5]);
    expect(r.errors[2].message).toMatch(/price "abc".*date "2026-02-30"/);
  });
  it("needs SKU and description columns", () => {
    expect(parsePriceRows([["Brand", "Price"]]).missing).toEqual(["sku", "description"]);
  });
  it("parses amounts and dates", () => {
    expect(parseAmount("")).toBeNull();
    expect(parseAmount("1,000.25")).toBe(1000.25);
    expect(parseAmount("AED 12")).toBe(12);
    expect(Number.isNaN(parseAmount("12a")!)).toBe(true);
    expect(Number.isNaN(parseAmount("1.2.3")!)).toBe(true);
    expect(parseDate("1/2/2027")).toBe("2027-02-01");
    expect(parseDate("tomorrow")).toBeUndefined();
  });
});

describe("Search Console snapshot", () => {
  const table = [
    ["Top queries", "Clicks", "Impressions", "CTR", "Position"],
    ["mdb panel uae", "12", "300", "4%", "3.2"],
    ["amf panel price", "1", "220", "0.45%", "8.1"],
    ["switchgear sharjah", "0", "90", "0%", "22"],
    ["bad row", "x", "1", "1%", "1"],
  ];
  it("parses the Queries export", () => {
    const { rows, skipped } = parseGscCsv(table);
    expect(skipped).toBe(1);
    expect(rows[1]).toEqual({ query: "amf panel price", page: "", clicks: 1, impressions: 220, ctr: 0.0045, position: 8.1 });
    expect(quickWins(rows).map((r) => r.query)).toEqual(["amf panel price"]);
    expect(gaps(rows).map((r) => r.query)).toEqual(["switchgear sharjah"]);
    expect(totals(rows)).toMatchObject({ queries: 3, clicks: 13, impressions: 610 });
  });
  it("explains a wrong file", () => {
    expect(parseGscCsv([["Page", "Clicks"]]).error).toMatch(/Expected columns/);
  });
});

describe("report helpers", () => {
  it("derives lead sources", () => {
    expect(leadSource({ gclid: "x" }, null)).toBe("google ads");
    expect(leadSource({ utm_source: "LinkedIn", utm_medium: "social" }, null)).toBe("linkedin / social");
    expect(leadSource(null, "https://www.google.ae/")).toBe("google organic");
    expect(leadSource(null, "https://example.com/a")).toBe("example.com");
    expect(leadSource(null, null)).toBe("direct");
  });
  it("zero-fills days in UAE time and labels changes", () => {
    const now = new Date("2026-12-08T10:00:00Z");
    expect(perDay(["2026-12-07T21:00:00Z", "2026-12-08T01:00:00Z"], 3, now)).toEqual([
      { day: "2026-12-06", n: 0 },
      { day: "2026-12-07", n: 0 },
      { day: "2026-12-08", n: 2 },
    ]);
    expect(change(6, 4)).toBe("+2 (+50%)");
    expect(change(0, 0)).toBe("no change");
    expect(change(3, 0)).toBe("+3");
  });
});

describe("markdown", () => {
  it("renders the supported subset", () => {
    const html = renderMarkdown("# Title\n\nSome **bold** and *em* text with `x<y`.\n\n- one\n- two\n\n| A | B |\n|---|---|\n| 1 | 2 |\n\n[Contact](/en/contact)");
    expect(html).toContain("<h2>Title</h2>");
    expect(html).toContain("<strong>bold</strong> and <em>em</em>");
    expect(html).toContain("<code>x&lt;y</code>");
    expect(html).toContain("<ul><li>one</li><li>two</li></ul>");
    expect(html).toContain("<table><thead><tr><th>A</th><th>B</th></tr></thead><tbody><tr><td>1</td><td>2</td></tr></tbody></table>");
    expect(html).toContain('<a href="/en/contact">Contact</a>');
  });
  it("never emits raw HTML or unsafe links", () => {
    const html = renderMarkdown('<script>alert(1)</script>\n\n[x](javascript:alert(1)) [y](//evil.com) [z](https://ok.ae/?a=1&b="2") <img src=x onerror=alert(1)>');
    expect(html).not.toMatch(/<script|<img|href="javascript|href="\/\/evil/);
    expect(html).toContain("&lt;script&gt;");
    expect(html).toContain('href="https://ok.ae/?a=1&amp;b=&quot;2&quot;"');
  });
});
