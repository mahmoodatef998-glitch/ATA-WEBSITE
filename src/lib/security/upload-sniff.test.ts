import { describe, expect, it } from "vitest";
import { bytesMatch, kindFromDeclared, sniff } from "./upload-sniff";

const bytes = (...parts: (string | number[])[]) => {
  const out: number[] = [];
  for (const p of parts) out.push(...(typeof p === "string" ? [...p].map((c) => c.charCodeAt(0)) : p));
  while (out.length < 64) out.push(0);
  return new Uint8Array(out);
};

describe("upload sniffing", () => {
  it("detects common signatures", () => {
    expect(sniff(bytes("%PDF-1.7"))).toBe("pdf");
    expect(sniff(bytes([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]))).toBe("png");
    expect(sniff(bytes([0xff, 0xd8, 0xff, 0xe0]))).toBe("jpeg");
    expect(sniff(bytes("RIFF", [0, 0, 0, 0], "WEBP"))).toBe("webp");
    expect(sniff(bytes("AC1032"))).toBe("dwg");
    expect(sniff(bytes("MZ"))).toBeNull(); // Windows executable
  });

  it("requires extension + MIME to agree with the allowlist", () => {
    expect(kindFromDeclared("boq.pdf", "application/pdf")).toBe("pdf");
    expect(kindFromDeclared("boq.pdf.exe", "application/pdf")).toBeNull();
    expect(kindFromDeclared("boq.xls", "application/vnd.ms-excel")).toBeNull();
    expect(kindFromDeclared("plan.dwg", "")).toBe("dwg");
  });

  it("rejects a renamed file whose bytes do not match", () => {
    expect(bytesMatch("pdf", bytes("MZ"))).toBe(false);
    expect(bytesMatch("png", bytes("%PDF-1.4"))).toBe(false);
  });

  it("accepts an xlsx zip that contains the workbook part", () => {
    const xlsx = bytes([0x50, 0x4b, 0x03, 0x04], "....[Content_Types].xml....xl/workbook.xml");
    expect(bytesMatch("xlsx", xlsx)).toBe(true);
    expect(bytesMatch("docx", xlsx)).toBe(false);
  });
});
