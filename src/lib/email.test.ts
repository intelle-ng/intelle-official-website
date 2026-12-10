import { describe, expect, it, vi } from "vitest";
import {
  DEFAULT_FORM_FROM,
  RESEND_API_URL,
  consultationEmail,
  deliverSubmission,
  enquiryEmail,
  sendEmail,
  type EmailMessage,
} from "@/lib/email";
import type { Consultation } from "@/lib/consultation";
import type { Enquiry } from "@/lib/enquiry";

const recipients = ["hello@intelle.ng", "support@intelle.ng"] as const;

const message: EmailMessage = {
  subject: "New enquiry",
  text: "Hello",
  replyTo: "adaeze@example.com",
};

const enquiry: Enquiry = {
  name: "Adaeze Okafor",
  email: "adaeze@example.com",
  phone: "+234 803 000 0000",
  topic: "escrow",
  message: "I am buying an off-plan unit in Lekki and need escrow.",
};

const consultation: Consultation = {
  name: "Tunde Bello",
  email: "tunde@example.com",
  phone: "+234 802 000 0000",
  topic: "offPlan",
  format: "video",
  date: "2026-12-21",
  timeWindow: "morning",
  location: undefined,
  notes: "Second instalment due soon.",
};

function okResponse() {
  return new Response(JSON.stringify({ id: "email_123" }), { status: 200 });
}

describe("sendEmail", () => {
  it("posts the message to Resend for every recipient, with the visitor as reply-to", async () => {
    const fetchImpl = vi.fn().mockResolvedValue(okResponse());

    const result = await sendEmail(message, {
      apiKey: "re_test",
      to: recipients,
      fetchImpl,
    });

    expect(result).toEqual({ ok: true });
    const [url, init] = fetchImpl.mock.calls[0];
    expect(url).toBe(RESEND_API_URL);
    expect(init.method).toBe("POST");
    expect(init.headers.Authorization).toBe("Bearer re_test");
    expect(JSON.parse(init.body)).toEqual({
      from: DEFAULT_FORM_FROM,
      to: ["hello@intelle.ng", "support@intelle.ng"],
      reply_to: "adaeze@example.com",
      subject: "New enquiry",
      text: "Hello",
    });
  });

  it("uses a custom sender when one is configured", async () => {
    const fetchImpl = vi.fn().mockResolvedValue(okResponse());

    await sendEmail(message, {
      apiKey: "re_test",
      from: "Intelle <forms@mail.intelle.ng>",
      to: recipients,
      fetchImpl,
    });

    expect(JSON.parse(fetchImpl.mock.calls[0][1].body).from).toBe(
      "Intelle <forms@mail.intelle.ng>",
    );
  });

  it("reports not-configured without calling Resend when there is no API key", async () => {
    const fetchImpl = vi.fn();

    const result = await sendEmail(message, {
      apiKey: undefined,
      to: recipients,
      fetchImpl,
    });

    expect(result).toEqual({ ok: false, reason: "not-configured" });
    expect(fetchImpl).not.toHaveBeenCalled();
  });

  it("reports a failure when Resend rejects the request", async () => {
    const fetchImpl = vi.fn().mockResolvedValue(
      new Response(JSON.stringify({ message: "Domain not verified" }), {
        status: 403,
      }),
    );

    const result = await sendEmail(message, {
      apiKey: "re_test",
      to: recipients,
      fetchImpl,
    });

    expect(result).toEqual({
      ok: false,
      reason: "failed",
      detail: "HTTP 403: Domain not verified",
    });
  });

  it("reports a failure when the request itself fails", async () => {
    const fetchImpl = vi.fn().mockRejectedValue(new Error("network down"));

    const result = await sendEmail(message, {
      apiKey: "re_test",
      to: recipients,
      fetchImpl,
    });

    expect(result).toEqual({
      ok: false,
      reason: "failed",
      detail: "network down",
    });
  });
});

describe("enquiryEmail", () => {
  it("names the topic and sender in the subject and lists every field", () => {
    const email = enquiryEmail(enquiry);

    expect(email.subject).toBe("New enquiry: Escrow services – Adaeze Okafor");
    expect(email.replyTo).toBe("adaeze@example.com");
    expect(email.text).toContain("Name: Adaeze Okafor");
    expect(email.text).toContain("Email: adaeze@example.com");
    expect(email.text).toContain("Phone: +234 803 000 0000");
    expect(email.text).toContain("Topic: Escrow services");
    expect(email.text).toContain(
      "I am buying an off-plan unit in Lekki and need escrow.",
    );
  });

  it("says when no phone number was given", () => {
    expect(enquiryEmail({ ...enquiry, phone: undefined }).text).toContain(
      "Phone: Not given",
    );
  });

  it("keeps the subject on one line even if the name has line breaks", () => {
    const email = enquiryEmail({ ...enquiry, name: "Ada\r\nBcc: x@evil.test" });

    expect(email.subject).not.toMatch(/[\r\n]/);
  });
});

describe("consultationEmail", () => {
  it("summarises the request with readable labels and the date in words", () => {
    const email = consultationEmail(consultation);

    expect(email.subject).toBe(
      "Consultation request: Buying off-plan – Tunde Bello",
    );
    expect(email.replyTo).toBe("tunde@example.com");
    expect(email.text).toContain("Meeting: Video call");
    expect(email.text).toContain("Preferred date: Monday, 21 December 2026");
    expect(email.text).toContain("Preferred time: Morning · 9am – 12pm (WAT)");
    expect(email.text).toContain("Second instalment due soon.");
    expect(email.text).not.toContain("Location:");
  });

  it("includes the location for in-person meetings", () => {
    const email = consultationEmail({
      ...consultation,
      format: "inPerson",
      location: "Lekki Phase 1",
    });

    expect(email.text).toContain("Meeting: In person");
    expect(email.text).toContain("Location: Lekki Phase 1");
  });
});

describe("deliverSubmission", () => {
  const payload = { type: "enquiry" };

  it("emails the team when Resend is configured, and skips the webhook", async () => {
    const fetchImpl = vi.fn().mockResolvedValue(okResponse());

    const result = await deliverSubmission(message, payload, {
      resendApiKey: "re_test",
      to: recipients,
      webhookUrl: "https://hooks.example.com/forms",
      fetchImpl,
    });

    expect(result).toEqual({ ok: true });
    expect(fetchImpl).toHaveBeenCalledTimes(1);
    expect(fetchImpl.mock.calls[0][0]).toBe(RESEND_API_URL);
  });

  it("falls back to the webhook when Resend is not configured", async () => {
    const fetchImpl = vi
      .fn()
      .mockResolvedValue(new Response(null, { status: 200 }));

    const result = await deliverSubmission(message, payload, {
      resendApiKey: undefined,
      to: recipients,
      webhookUrl: "https://hooks.example.com/forms",
      fetchImpl,
    });

    expect(result).toEqual({ ok: true });
    expect(fetchImpl.mock.calls[0][0]).toBe("https://hooks.example.com/forms");
    expect(JSON.parse(fetchImpl.mock.calls[0][1].body)).toEqual(payload);
  });

  it("reports not-configured when neither Resend nor a webhook is set", async () => {
    const fetchImpl = vi.fn();

    const result = await deliverSubmission(message, payload, {
      resendApiKey: undefined,
      to: recipients,
      webhookUrl: undefined,
      fetchImpl,
    });

    expect(result).toEqual({ ok: false, reason: "not-configured" });
    expect(fetchImpl).not.toHaveBeenCalled();
  });
});
