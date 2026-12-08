/** Price list import: header mapping + validation. Pure, so it is unit-tested; the action only writes. */
import { excelDate } from "./xlsx";

export type PriceItem = {
  sku: string;
  brand: string | null;
  description: string;
  unit: string | null;
  cost: number | null;
  price: number | null;
  currency: string;
  valid_until: string | null;
  notes: string | null;
};

const ALIASES: Record<keyof PriceItem, string[]> = {
  sku: ["sku", "code", "item code", "item", "part number", "part no", "part no.", "catalogue number", "cat no", "reference", "ref"],
  brand: ["brand", "make", "manufacturer"],
  description: ["description", "desc", "item description", "product", "name"],
  unit: ["unit", "uom", "unit of measure"],
  cost: ["cost", "cost price", "buy price", "purchase price"],
  price: ["price", "sell price", "selling price", "unit price", "list price"],
  currency: ["currency", "ccy", "curr"],
  valid_until: ["valid until", "valid_until", "validity", "expiry", "expires"],
  notes: ["notes", "note", "remarks", "comment", "comments"],
};

const norm = (s: string) => s.toLowerCase().replace(/[_\s]+/g, " ").replace(/[^\w .]/g, "").trim();

export function mapHeader(header: string[]): Partial<Record<keyof PriceItem, number>> {
  const map: Partial<Record<keyof PriceItem, number>> = {};
  header.forEach((h, i) => {
    const n = norm(h);
    for (const [key, names] of Object.entries(ALIASES) as [keyof PriceItem, string[]][]) {
      if (map[key] === undefined && names.includes(n)) map[key] = i;
    }
  });
  return map;
}

/** "1,234.50", "AED 1 234.5", "1234 USD" → number; "" → null; anything else → NaN. Commas are thousands separators. */
export function parseAmount(v: string): number | null {
  const s = v.trim().replace(/^[A-Z]{3}(?=[\s\d-])\s*|(?<=\d)\s*[A-Z]{3}$/g, "").replace(/[\s,]/g, "");
  if (!s) return null;
  return /^-?\d+(\.\d+)?$/.test(s) ? Math.round(Number(s) * 100) / 100 : NaN;
}

/** ISO date, dd/mm/yyyy (UAE order) or an Excel serial → YYYY-MM-DD; "" → null; invalid → undefined. */
export function parseDate(v: string): string | null | undefined {
  const s = v.trim();
  if (!s) return null;
  if (/^\d{4}-\d{2}-\d{2}/.test(s)) return isValid(s.slice(0, 10)) ? s.slice(0, 10) : undefined;
  const dmy = /^(\d{1,2})[/.-](\d{1,2})[/.-](\d{4})$/.exec(s);
  if (dmy) {
    const iso = `${dmy[3]}-${dmy[2].padStart(2, "0")}-${dmy[1].padStart(2, "0")}`;
    return isValid(iso) ? iso : undefined;
  }
  if (/^\d{5}(\.\d+)?$/.test(s)) return excelDate(Number(s));
  return undefined;
}

function isValid(iso: string) {
  const d = new Date(`${iso}T00:00:00Z`);
  return !Number.isNaN(d.getTime()) && d.toISOString().slice(0, 10) === iso;
}

export type ImportResult = { items: PriceItem[]; errors: { row: number; message: string }[]; missing: string[] };

export function parsePriceRows(table: string[][]): ImportResult {
  const [header, ...rows] = table;
  const map = mapHeader(header ?? []);
  const missing = (["sku", "description"] as const).filter((k) => map[k] === undefined);
  if (missing.length) return { items: [], errors: [], missing };

  const items: PriceItem[] = [];
  const errors: ImportResult["errors"] = [];
  const seen = new Set<string>();
  const cell = (r: string[], k: keyof PriceItem) => (map[k] === undefined ? "" : (r[map[k]!] ?? "").trim());

  rows.forEach((r, i) => {
    const rowNo = i + 2; // 1-based, after the header
    const sku = cell(r, "sku").slice(0, 120);
    const description = cell(r, "description").slice(0, 500);
    const problems: string[] = [];
    if (!sku) problems.push("SKU is empty");
    if (!description) problems.push("description is empty");
    if (sku && seen.has(sku.toLowerCase())) problems.push(`duplicate SKU ${sku}`);
    const cost = parseAmount(cell(r, "cost"));
    const price = parseAmount(cell(r, "price"));
    if (Number.isNaN(cost)) problems.push(`cost "${cell(r, "cost")}" is not a number`);
    if (Number.isNaN(price)) problems.push(`price "${cell(r, "price")}" is not a number`);
    const currency = (cell(r, "currency") || "AED").toUpperCase();
    if (!/^[A-Z]{3}$/.test(currency)) problems.push(`currency "${currency}" is not a 3-letter code`);
    const valid = parseDate(cell(r, "valid_until"));
    if (valid === undefined) problems.push(`date "${cell(r, "valid_until")}" is not valid`);
    if (problems.length) {
      errors.push({ row: rowNo, message: problems.join("; ") });
      return;
    }
    seen.add(sku.toLowerCase());
    items.push({
      sku,
      brand: cell(r, "brand").slice(0, 80) || null,
      description,
      unit: cell(r, "unit").slice(0, 20) || null,
      cost,
      price,
      currency,
      valid_until: valid ?? null,
      notes: cell(r, "notes").slice(0, 500) || null,
    });
  });
  return { items, errors, missing: [] };
}
