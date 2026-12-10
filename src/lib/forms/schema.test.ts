import { describe, expect, it } from "vitest";
import { leadSchema, uploadSignSchema } from "./schema";

const valid = {
  formType: "rfq",
  locale: "en",
  sourcePage: "/en/request-quote",
  name: "Ahmed Ali",
  email: "ahmed@example.com",
  phone: "+971 50 123 4567",
  message: "MDB 2500 A",
  elapsedMs: 12000,
};

describe("leadSchema", () => {
  it("accepts a valid lead and fills defaults", () => {
    const r = leadSchema.parse(valid);
    expect(r.company).toBe("");
    expect(r.files).toEqual([]);
  });
  it("rejects bad email and phone", () => {
    expect(leadSchema.safeParse({ ...valid, email: "x@y" }).success).toBe(false);
    expect(leadSchema.safeParse({ ...valid, phone: "call me" }).success).toBe(false);
  });
  it("rejects file paths outside the pending prefix", () => {
    const bad = { ...valid, files: [{ path: "../leads/secret.pdf", name: "a.pdf" }] };
    expect(leadSchema.safeParse(bad).success).toBe(false);
    const ok = { ...valid, files: [{ path: "pending/2026-12-07/0b8f8f0e-1c2d-4e5f-8a9b-0c1d2e3f4a5b.pdf", name: "BOQ.pdf" }] };
    expect(leadSchema.safeParse(ok).success).toBe(true);
  });
  it("rejects more than 5 files and oversized payloads", () => {
    const f = { path: "pending/2026-12-07/0b8f8f0e-1c2d-4e5f-8a9b-0c1d2e3f4a5b.pdf", name: "a.pdf" };
    expect(leadSchema.safeParse({ ...valid, files: Array(6).fill(f) }).success).toBe(false);
    expect(leadSchema.safeParse({ ...valid, payload: { x: "a".repeat(11_000) } }).success).toBe(false);
  });
  it("rejects a source page that is not a path", () => {
    expect(leadSchema.safeParse({ ...valid, sourcePage: "https://evil.example" }).success).toBe(false);
  });
});

describe("uploadSignSchema", () => {
  it("requires a positive integer size", () => {
    expect(uploadSignSchema.safeParse({ name: "a.pdf", size: 0, type: "application/pdf" }).success).toBe(false);
  });
});
