"use server";

import { TURNSTILE_ACTIONS } from "@/lib/turnstile";
import { checkTurnstile } from "@/lib/turnstile-server";
import { ENQUIRY_FIELDS, parseEnquiry, type FieldErrors } from "@/lib/enquiry";
import { deliverEnquiry, formDeliveryOptions } from "@/lib/form-delivery";
import { readFields } from "@/lib/form-data";

export type EnquiryFormState = {
  status: "idle" | "success" | "error";
  message: string;
  fieldErrors: FieldErrors;
  /** Submitted values echoed back so the form can be refilled after an error. */
  values: Record<string, string>;
};

const SUCCESS_MESSAGE =
  "Thank you. Your enquiry has been received and our team will be in touch shortly.";

export async function submitEnquiry(
  _previous: EnquiryFormState,
  formData: FormData,
): Promise<EnquiryFormState> {
  const values = readFields(formData, ENQUIRY_FIELDS);
  const parsed = parseEnquiry(formData);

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
    TURNSTILE_ACTIONS.contact,
  );
  if (turnstileError) {
    return {
      status: "error",
      message: turnstileError,
      fieldErrors: {},
      values,
    };
  }

  const delivery = await deliverEnquiry(
    parsed.enquiry,
    formDeliveryOptions(process.env.CONTACT_WEBHOOK_URL),
  );

  if (!delivery.ok) {
    console.error(
      "[contact] enquiry delivery failed:",
      delivery.reason === "failed" ? delivery.detail : delivery.reason,
    );
    return {
      status: "error",
      message:
        "Sorry, we couldn't send your enquiry just now. Please try again in a few minutes.",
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
