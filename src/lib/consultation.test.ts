import { describe, expect, it, vi } from "vitest";
import {
  deliverConsultation,
  parseConsultation,
  todayInLagos,
  type Consultation,
} from "@/lib/consultation";

const TODAY = "2026-12-07";

function formDataFrom(fields: Record<string, string>): FormData {
  const formData = new FormData();
  for (const [key, value] of Object.entries(fields)) {
    formData.set(key, value);
  }
  return formData;
}

const validFields = {
  name: "Chinedu Bello",
  email: "chinedu@example.com",
  phone: "+234 802 000 0000",
  topic: "offPlan",
  format: "video",
  date: "2026-12-10",
  timeWindow: "morning",
  location: "Lekki, Lagos",
  notes: "Paying for a 3-bed off-plan unit in four instalments.",
  website: "",
};

const validConsultation: Consultation = {
  name: "Chinedu Bello",
  email: "chinedu@example.com",
  phone: "+234 802 000 0000",
  topic: "offPlan",
  format: "video",
  date: "2026-12-10",
  timeWindow: "morning",
  location: "Lekki, Lagos",
  notes: "Paying for a 3-bed off-plan unit in four instalments.",
};

function parse(fields: Record<string, string>) {
  return parseConsultation(formDataFrom(fields), { today: TODAY });
}

function fieldErrorsOf(fields: Record<string, string>) {
  const result = parse(fields);
  if (result.ok) throw new Error("expected validation to fail");
  return result.fieldErrors;
}

describe("parseConsultation", () => {
  it("accepts a complete booking request and trims whitespace", () => {
    const result = parse({ ...validFields, name: "  Chinedu Bello " });

    expect(result).toEqual({ ok: true, consultation: validConsultation });
  });

  it("treats blank optional location and notes as not provided", () => {
    const result = parse({ ...validFields, location: " ", notes: "" });

    expect(result).toEqual({
      ok: true,
      consultation: { ...validConsultation, location: undefined, notes: undefined },
    });
  });

  it("accepts today as the preferred date", () => {
    expect(parse({ ...validFields, date: TODAY }).ok).toBe(true);
  });

  it("requires a phone number, unlike a general enquiry", () => {
    expect(fieldErrorsOf({ ...validFields, phone: "" }).phone).toBeDefined();
  });

  it("rejects a preferred date in the past", () => {
    expect(fieldErrorsOf({ ...validFields, date: "2026-12-06" }).date).toBeDefined();
  });

  it("rejects a preferred date more than 90 days ahead", () => {
    expect(fieldErrorsOf({ ...validFields, date: "2027-03-08" }).date).toBeDefined();
    expect(parse({ ...validFields, date: "2027-03-07" }).ok).toBe(true);
  });

  it("rejects dates that are not real calendar dates", () => {
    expect(fieldErrorsOf({ ...validFields, date: "2026-13-45" }).date).toBeDefined();
    expect(fieldErrorsOf({ ...validFields, date: "next tuesday" }).date).toBeDefined();
  });

  it("rejects unknown topics, meeting formats and time windows", () => {
    const errors = fieldErrorsOf({
      ...validFields,
      topic: "lottery",
      format: "carrier-pigeon",
      timeWindow: "midnight",
    });

    expect(Object.keys(errors).sort()).toEqual(["format", "timeWindow", "topic"]);
  });

  it("returns errors for every required field when the form is empty", () => {
    const errors = fieldErrorsOf({});

    expect(Object.keys(errors).sort()).toEqual(
      ["date", "email", "format", "name", "phone", "timeWindow", "topic"].sort(),
    );
  });

  it("flags submissions that fill the hidden honeypot field as spam", () => {
    expect(parse({ ...validFields, website: "http://spam.example" })).toEqual({
      ok: false,
      isSpam: true,
      fieldErrors: {},
    });
  });
});

describe("todayInLagos", () => {
  it("uses West Africa Time, so late UTC evening is already tomorrow in Lagos", () => {
    expect(todayInLagos(new Date("2026-12-06T23:30:00Z"))).toBe("2026-12-07");
    expect(todayInLagos(new Date("2026-12-06T22:30:00Z"))).toBe("2026-12-06");
  });
});

describe("deliverConsultation", () => {
  it("posts the booking request tagged as a consultation", async () => {
    const fetchImpl = vi.fn().mockResolvedValue(new Response(null, { status: 200 }));

    const result = await deliverConsultation(validConsultation, {
      webhookUrl: "https://hooks.example.com/bookings",
      fetchImpl,
    });

    expect(result).toEqual({ ok: true });
    const [url, init] = fetchImpl.mock.calls[0];
    expect(url).toBe("https://hooks.example.com/bookings");
    expect(JSON.parse(init.body)).toEqual({ type: "consultation", ...validConsultation });
  });

  it("reports not-configured when no webhook URL is set", async () => {
    const result = await deliverConsultation(validConsultation, { webhookUrl: undefined });

    expect(result).toEqual({ ok: false, reason: "not-configured" });
  });
});
