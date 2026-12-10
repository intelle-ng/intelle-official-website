"use server";

import { TURNSTILE_ACTIONS } from "@/lib/turnstile";
import { checkTurnstile } from "@/lib/turnstile-server";
import {
  CONSULTATION_FIELDS,
  parseConsultation,
  todayInLagos,
  type ConsultationFieldErrors,
} from "@/lib/consultation";
import { readFields } from "@/lib/form-data";
import { deliverConsultation, formDeliveryOptions } from "@/lib/form-delivery";

export type ConsultationFormState = {
  status: "idle" | "success" | "error";
  message: string;
  fieldErrors: ConsultationFieldErrors;
  /** Submitted values echoed back so the form can be refilled after an error. */
  values: Record<string, string>;
};

const SUCCESS_MESSAGE =
  "Thank you. We've received your request and will email you to confirm a time.";

export async function requestConsultation(
  _previous: ConsultationFormState,
  formData: FormData,
): Promise<ConsultationFormState> {
  const values = readFields(formData, CONSULTATION_FIELDS);
  const parsed = parseConsultation(formData, {
    today: todayInLagos(new Date()),
  });

  if (!parsed.ok) {
    // Bots that fill the honeypot get a normal-looking reply and nothing is sent.
    if (parsed.isSpam) {
      return {
        status: "success",
        message: SUCCESS_MESSAGE,
        fieldErrors: {},
        values: {},
      };
    }
    return {
      status: "error",
      message: "Please check the highlighted fields and try again.",
      fieldErrors: parsed.fieldErrors,
      values,
    };
  }

  // Only valid submissions are checked, so a visitor fixing typos doesn't burn their token.
  const turnstileError = await checkTurnstile(
    formData,
    TURNSTILE_ACTIONS.consultation,
  );
  if (turnstileError) {
    return {
      status: "error",
      message: turnstileError,
      fieldErrors: {},
      values,
    };
  }

  // Emailed to the team via Resend. Without Resend, bookings can go to their own
  // webhook (e.g. a calendar tool) or share the contact webhook.
  const delivery = await deliverConsultation(
    parsed.consultation,
    formDeliveryOptions(
      process.env.CONSULTATION_WEBHOOK_URL || process.env.CONTACT_WEBHOOK_URL,
    ),
  );

  if (!delivery.ok) {
    console.error(
      "[book-consultation] request delivery failed:",
      delivery.reason === "failed" ? delivery.detail : delivery.reason,
    );
    return {
      status: "error",
      message:
        "Sorry, we couldn't send your request just now. Please try again in a few minutes.",
      fieldErrors: {},
      values,
    };
  }

  return {
    status: "success",
    message: SUCCESS_MESSAGE,
    fieldErrors: {},
    values: {},
  };
}
