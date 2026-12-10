import { describe, expect, it } from "vitest";
import { parseEnquiry, type Enquiry } from "@/lib/enquiry";

function formDataFrom(fields: Record<string, string>): FormData {
  const formData = new FormData();
  for (const [key, value] of Object.entries(fields)) {
    formData.set(key, value);
  }
  return formData;
}

const validFields = {
  name: "Adaeze Okafor",
  email: "adaeze@example.com",
  phone: "+234 803 000 0000",
  topic: "escrow",
  message: "I am buying an off-plan unit in Lekki and need escrow.",
  website: "",
};

const validEnquiry: Enquiry = {
  name: "Adaeze Okafor",
  email: "adaeze@example.com",
  phone: "+234 803 000 0000",
  topic: "escrow",
  message: "I am buying an off-plan unit in Lekki and need escrow.",
};

describe("parseEnquiry", () => {
  it("accepts a complete, valid enquiry and trims whitespace", () => {
    const result = parseEnquiry(
      formDataFrom({ ...validFields, name: "  Adaeze Okafor  " }),
    );

    expect(result).toEqual({ ok: true, enquiry: validEnquiry });
  });

  it("treats a blank phone number as not provided", () => {
    const result = parseEnquiry(formDataFrom({ ...validFields, phone: "" }));

    expect(result).toEqual({
      ok: true,
      enquiry: { ...validEnquiry, phone: undefined },
    });
  });

  it("returns a field error for each invalid field", () => {
    const result = parseEnquiry(
      formDataFrom({
        name: "A",
        email: "not-an-email",
        phone: "call me",
        topic: "lottery",
        message: "Hi",
        website: "",
      }),
    );

    expect(result.ok).toBe(false);
    if (result.ok) return;
    expect(Object.keys(result.fieldErrors).sort()).toEqual(
      ["email", "message", "name", "phone", "topic"].sort(),
    );
  });

  it("returns field errors when required fields are missing entirely", () => {
    const result = parseEnquiry(new FormData());

    expect(result.ok).toBe(false);
    if (result.ok) return;
    expect(result.fieldErrors.name).toBeDefined();
    expect(result.fieldErrors.email).toBeDefined();
    expect(result.fieldErrors.message).toBeDefined();
  });

  it("flags submissions that fill the hidden honeypot field as spam", () => {
    const result = parseEnquiry(
      formDataFrom({ ...validFields, website: "http://spam.example" }),
    );

    expect(result).toEqual({ ok: false, isSpam: true, fieldErrors: {} });
  });

  it("rejects messages longer than the maximum length", () => {
    const result = parseEnquiry(
      formDataFrom({ ...validFields, message: "x".repeat(2001) }),
    );

    expect(result.ok).toBe(false);
    if (result.ok) return;
    expect(result.fieldErrors.message).toBeDefined();
  });
});
