import { formRecipients } from "@/content/company";
import type { Consultation } from "@/lib/consultation";
import {
  consultationEmail,
  deliverSubmission,
  enquiryEmail,
  type SubmissionDeliveryOptions,
} from "@/lib/email";
import type { Enquiry } from "@/lib/enquiry";
import type { DeliveryResult } from "@/lib/webhook";

/** Delivery settings from the server environment, for a form's fallback webhook. */
export function formDeliveryOptions(
  webhookUrl: string | undefined,
): SubmissionDeliveryOptions {
  return {
    resendApiKey: process.env.RESEND_API_KEY || undefined,
    from: process.env.FORM_EMAIL_FROM || undefined,
    to: formRecipients,
    webhookUrl: webhookUrl || undefined,
  };
}

/** Emails a contact-form enquiry to the team (or posts it to the fallback webhook). */
export function deliverEnquiry(
  enquiry: Enquiry,
  options: SubmissionDeliveryOptions,
): Promise<DeliveryResult> {
  return deliverSubmission(enquiryEmail(enquiry), enquiry, options);
}

/** Emails a booking request to the team; the webhook payload is tagged so it can be told apart from enquiries. */
export function deliverConsultation(
  consultation: Consultation,
  options: SubmissionDeliveryOptions,
): Promise<DeliveryResult> {
  return deliverSubmission(
    consultationEmail(consultation),
    { type: "consultation", ...consultation },
    options,
  );
}
