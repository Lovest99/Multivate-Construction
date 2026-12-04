import { describe, expect, it } from "vitest";
import { buildLeadSchema, zwWhatsAppSchema } from "./schemas";

describe("Zimbabwe WhatsApp & lead form schemas", () => {
  it("accepts valid Zimbabwe mobile numbers in local, 0-prefixed, or 263-prefixed formats", () => {
    expect(zwWhatsAppSchema.parse("772123456")).toBe("772123456");
    expect(zwWhatsAppSchema.parse("0772 123 456")).toBe("772123456");
    expect(zwWhatsAppSchema.parse("+263 71 456 7890")).toBe("714567890");
    expect(zwWhatsAppSchema.parse("782999111")).toBe("782999111");
  });

  it("rejects invalid mobile prefixes and short numbers", () => {
    expect(() => zwWhatsAppSchema.parse("792123456")).toThrow();
    expect(() => zwWhatsAppSchema.parse("701234567")).toThrow();
    expect(() => zwWhatsAppSchema.parse("77212345")).toThrow();
    expect(() => zwWhatsAppSchema.parse("abc")).toThrow();
  });

  it("enforces required email and privacy consent on lead forms", () => {
    const schema = buildLeadSchema(["email"], { requireConsent: true });
    expect(schema.safeParse({ email: "director@company.co.zw", consent: true }).success).toBe(true);
    expect(schema.safeParse({ email: "invalid-email", consent: true }).success).toBe(false);
    expect(schema.safeParse({ email: "director@company.co.zw", consent: false }).success).toBe(false);
  });
});
