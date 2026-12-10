import { afterEach, describe, expect, it, vi } from "vitest";
import { RESEND_API_URL } from "@/lib/email";
import type { Consultation } from "@/lib/consultation";
import type { Enquiry } from "@/lib/enquiry";
import {
  deliverConsultation,
  deliverEnquiry,
  formDeliveryOptions,
} from "@/lib/form-delivery";

const enquiry: Enquiry = {
  name: "Adaeze Okafor",
  email: "adaeze@example.com",
  phone: "+234 803 000 0000",
  topic: "escrow",
  message: "I am buying an off-plan unit in Lekki and need escrow.",
};

const consultation: Consultation = {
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

const webhookOnly = {
  resendApiKey: undefined,
  to: ["hello@intelle.ng", "support@intelle.ng"],
  webhookUrl: undefined,
};

afterEach(() => {
  vi.unstubAllEnvs();
});

describe("formDeliveryOptions", () => {
  it("sends to both team inboxes using the Resend settings from the environment", () => {
    vi.stubEnv("RESEND_API_KEY", "re_test");
    vi.stubEnv("FORM_EMAIL_FROM", "Intelle <no-reply@intelle.ng>");

    expect(formDeliveryOptions("https://hooks.example.com/forms")).toEqual({
      resendApiKey: "re_test",
      from: "Intelle <no-reply@intelle.ng>",
      to: ["hello@intelle.ng", "support@intelle.ng"],
      webhookUrl: "https://hooks.example.com/forms",
    });
  });

  it("treats empty settings as not set", () => {
    vi.stubEnv("RESEND_API_KEY", "");
    vi.stubEnv("FORM_EMAIL_FROM", "");

    const options = formDeliveryOptions("");

    expect(options.resendApiKey).toBeUndefined();
    expect(options.from).toBeUndefined();
    expect(options.webhookUrl).toBeUndefined();
  });
});

describe("deliverEnquiry", () => {
  it("emails the enquiry to the team when Resend is configured", async () => {
    const fetchImpl = vi
      .fn()
      .mockResolvedValue(new Response("{}", { status: 200 }));

    const result = await deliverEnquiry(enquiry, {
      ...webhookOnly,
      resendApiKey: "re_test",
      fetchImpl,
    });

    expect(result).toEqual({ ok: true });
    const [url, init] = fetchImpl.mock.calls[0];
    expect(url).toBe(RESEND_API_URL);
    const body = JSON.parse(init.body);
    expect(body.to).toEqual(["hello@intelle.ng", "support@intelle.ng"]);
    expect(body.reply_to).toBe("adaeze@example.com");
    expect(body.subject).toBe("New enquiry: Escrow services – Adaeze Okafor");
  });

  it("posts the enquiry as JSON to the webhook when Resend is not configured", async () => {
    const fetchImpl = vi
      .fn()
      .mockResolvedValue(new Response(null, { status: 200 }));

    const result = await deliverEnquiry(enquiry, {
      ...webhookOnly,
      webhookUrl: "https://hooks.example.com/enquiries",
      fetchImpl,
    });

    expect(result).toEqual({ ok: true });
    const [url, init] = fetchImpl.mock.calls[0];
    expect(url).toBe("https://hooks.example.com/enquiries");
    expect(init.method).toBe("POST");
    expect(init.headers).toEqual({ "Content-Type": "application/json" });
    expect(JSON.parse(init.body)).toEqual(enquiry);
  });

  it("reports failure when the webhook responds with an error status", async () => {
    const fetchImpl = vi
      .fn()
      .mockResolvedValue(new Response(null, { status: 502 }));

    const result = await deliverEnquiry(enquiry, {
      ...webhookOnly,
      webhookUrl: "https://hooks.example.com/enquiries",
      fetchImpl,
    });

    expect(result).toEqual({ ok: false, reason: "failed", detail: "HTTP 502" });
  });

  it("reports not-configured when neither Resend nor a webhook is set", async () => {
    const fetchImpl = vi.fn();

    const result = await deliverEnquiry(enquiry, {
      ...webhookOnly,
      webhookUrl: undefined,
      fetchImpl,
    });

    expect(result).toEqual({ ok: false, reason: "not-configured" });
    expect(fetchImpl).not.toHaveBeenCalled();
  });
});

describe("deliverConsultation", () => {
  it("emails the booking request to the team when Resend is configured", async () => {
    const fetchImpl = vi
      .fn()
      .mockResolvedValue(new Response("{}", { status: 200 }));

    const result = await deliverConsultation(consultation, {
      ...webhookOnly,
      resendApiKey: "re_test",
      fetchImpl,
    });

    expect(result).toEqual({ ok: true });
    const body = JSON.parse(fetchImpl.mock.calls[0][1].body);
    expect(body.subject).toBe(
      "Consultation request: Buying off-plan – Chinedu Bello",
    );
    expect(body.reply_to).toBe("chinedu@example.com");
  });

  it("posts the booking request tagged as a consultation to the webhook when Resend is not configured", async () => {
    const fetchImpl = vi
      .fn()
      .mockResolvedValue(new Response(null, { status: 200 }));

    const result = await deliverConsultation(consultation, {
      ...webhookOnly,
      webhookUrl: "https://hooks.example.com/bookings",
      fetchImpl,
    });

    expect(result).toEqual({ ok: true });
    const [url, init] = fetchImpl.mock.calls[0];
    expect(url).toBe("https://hooks.example.com/bookings");
    expect(JSON.parse(init.body)).toEqual({
      type: "consultation",
      ...consultation,
    });
  });
});
