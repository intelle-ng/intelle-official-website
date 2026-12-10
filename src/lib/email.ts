import {
  CONSULTATION_TOPICS,
  MEETING_FORMATS,
  TIME_WINDOWS,
  type Consultation,
} from "@/lib/consultation";
import { ENQUIRY_TOPICS, type Enquiry } from "@/lib/enquiry";
import { postJson, type DeliveryResult } from "@/lib/webhook";

export const RESEND_API_URL = "https://api.resend.com/emails";

/** Sender used when FORM_EMAIL_FROM is not set. Its domain must be verified in Resend. */
export const DEFAULT_FORM_FROM = "Intelle Website <no-reply@intelle.ng>";

const SEND_TIMEOUT_MS = 10_000;

export type EmailMessage = {
  subject: string;
  text: string;
  /** The visitor's address, so the team can answer with a plain "Reply". */
  replyTo: string;
};

export type SendEmailOptions = {
  apiKey: string | undefined;
  /** "Name <address>"; defaults to DEFAULT_FORM_FROM. */
  from?: string;
  to: readonly string[];
  fetchImpl?: typeof fetch;
};

/** Why Resend refused a request, from its JSON error body when it has one. */
async function failureDetail(response: Response): Promise<string> {
  try {
    const body: unknown = await response.json();
    if (
      body &&
      typeof body === "object" &&
      "message" in body &&
      typeof body.message === "string"
    ) {
      return `HTTP ${response.status}: ${body.message}`;
    }
  } catch {
    // Not JSON: the status code alone is enough.
  }
  return `HTTP ${response.status}`;
}

/** Sends a plain-text email through Resend. Never throws. */
export async function sendEmail(
  message: EmailMessage,
  { apiKey, from = DEFAULT_FORM_FROM, to, fetchImpl = fetch }: SendEmailOptions,
): Promise<DeliveryResult> {
  if (!apiKey) {
    return { ok: false, reason: "not-configured" };
  }

  try {
    const response = await fetchImpl(RESEND_API_URL, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: [...to],
        reply_to: message.replyTo,
        subject: message.subject,
        text: message.text,
      }),
      signal: AbortSignal.timeout(SEND_TIMEOUT_MS),
    });

    if (!response.ok) {
      return {
        ok: false,
        reason: "failed",
        detail: await failureDetail(response),
      };
    }
    return { ok: true };
  } catch (error: unknown) {
    const detail = error instanceof Error ? error.message : "Unknown error";
    return { ok: false, reason: "failed", detail };
  }
}

/** Collapses line breaks so visitor input can never add lines to an email header. */
function oneLine(value: string): string {
  return value.replace(/[\r\n]+/g, " ").trim();
}

function lines(rows: readonly (string | false | undefined)[]): string {
  return rows.filter((row) => typeof row === "string").join("\n");
}

const FOOTER =
  "—\nSent from the contact form on intelle.ng. Reply to this email to answer the sender directly.";

export function enquiryEmail(enquiry: Enquiry): EmailMessage {
  const topic = ENQUIRY_TOPICS[enquiry.topic];
  return {
    subject: oneLine(`New enquiry: ${topic} – ${enquiry.name}`),
    replyTo: enquiry.email,
    text: lines([
      "New enquiry from the website",
      "",
      `Name: ${enquiry.name}`,
      `Email: ${enquiry.email}`,
      `Phone: ${enquiry.phone ?? "Not given"}`,
      `Topic: ${topic}`,
      "",
      "Message:",
      enquiry.message,
      "",
      FOOTER,
    ]),
  };
}

/** "2026-12-21" as "Monday, 21 December 2026". */
function longDate(isoDate: string): string {
  return new Intl.DateTimeFormat("en-GB", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${isoDate}T00:00:00Z`));
}

export function consultationEmail(consultation: Consultation): EmailMessage {
  const topic = CONSULTATION_TOPICS[consultation.topic];
  return {
    subject: oneLine(`Consultation request: ${topic} – ${consultation.name}`),
    replyTo: consultation.email,
    text: lines([
      "New consultation request from the website",
      "",
      `Name: ${consultation.name}`,
      `Email: ${consultation.email}`,
      `Phone: ${consultation.phone}`,
      `Topic: ${topic}`,
      `Meeting: ${MEETING_FORMATS[consultation.format].label}`,
      consultation.location && `Location: ${consultation.location}`,
      `Preferred date: ${longDate(consultation.date)}`,
      `Preferred time: ${TIME_WINDOWS[consultation.timeWindow]} (WAT)`,
      ...(consultation.notes ? ["", "Notes:", consultation.notes] : []),
      "",
      FOOTER.replace("contact form", "consultation booking form"),
    ]),
  };
}

export type SubmissionDeliveryOptions = {
  resendApiKey: string | undefined;
  from?: string;
  to: readonly string[];
  /** Used only when Resend is not configured. */
  webhookUrl: string | undefined;
  fetchImpl?: typeof fetch;
};

/**
 * Emails a form submission to the team through Resend. Without a Resend key it
 * falls back to posting the raw payload to the webhook, if one is set.
 */
export function deliverSubmission(
  message: EmailMessage,
  payload: unknown,
  { resendApiKey, from, to, webhookUrl, fetchImpl }: SubmissionDeliveryOptions,
): Promise<DeliveryResult> {
  if (resendApiKey) {
    return sendEmail(message, { apiKey: resendApiKey, from, to, fetchImpl });
  }
  return postJson(payload, { webhookUrl, fetchImpl });
}
