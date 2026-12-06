import { describe, expect, it, vi } from "vitest";
import { deliverEnquiry, parseEnquiry, type Enquiry } from "@/lib/enquiry";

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

describe("deliverEnquiry", () => {
  it("reports not-configured when no webhook URL is set, without calling fetch", async () => {
    const fetchImpl = vi.fn();

    const result = await deliverEnquiry(validEnquiry, {
      webhookUrl: undefined,
      fetchImpl,
    });

    expect(result).toEqual({ ok: false, reason: "not-configured" });
    expect(fetchImpl).not.toHaveBeenCalled();
  });

  it("posts the enquiry as JSON to the webhook and reports success", async () => {
    const fetchImpl = vi.fn().mockResolvedValue(new Response(null, { status: 200 }));

    const result = await deliverEnquiry(validEnquiry, {
      webhookUrl: "https://hooks.example.com/enquiries",
      fetchImpl,
    });

    expect(result).toEqual({ ok: true });
    expect(fetchImpl).toHaveBeenCalledTimes(1);
    const [url, init] = fetchImpl.mock.calls[0];
    expect(url).toBe("https://hooks.example.com/enquiries");
    expect(init.method).toBe("POST");
    expect(init.headers).toEqual({ "Content-Type": "application/json" });
    expect(JSON.parse(init.body)).toEqual(validEnquiry);
  });

  it("reports failure when the webhook responds with an error status", async () => {
    const fetchImpl = vi.fn().mockResolvedValue(new Response(null, { status: 502 }));

    const result = await deliverEnquiry(validEnquiry, {
      webhookUrl: "https://hooks.example.com/enquiries",
      fetchImpl,
    });

    expect(result).toEqual({ ok: false, reason: "failed", detail: "HTTP 502" });
  });

  it("reports failure when the request throws", async () => {
    const fetchImpl = vi.fn().mockRejectedValue(new Error("network down"));

    const result = await deliverEnquiry(validEnquiry, {
      webhookUrl: "https://hooks.example.com/enquiries",
      fetchImpl,
    });

    expect(result).toEqual({ ok: false, reason: "failed", detail: "network down" });
  });
});
