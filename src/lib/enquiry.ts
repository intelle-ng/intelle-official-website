import { z } from "zod";
import {
  emailSchema,
  firstErrorPerField,
  isHoneypotFilled,
  nameSchema,
  optionalPhoneSchema,
  readFields,
} from "@/lib/form-data";
import { postJson, type DeliveryOptions, type DeliveryResult } from "@/lib/webhook";

export { HONEYPOT_FIELD } from "@/lib/form-data";

export const ENQUIRY_TOPICS = {
  escrow: "Escrow services",
  title: "Title investigation & due diligence",
  settlement: "Settlement & closing",
  rentals: "Rental services",
  developer: "Developer compliance & off-plan escrow",
  partnership: "Partnership",
  other: "Something else",
} as const;

export type EnquiryTopic = keyof typeof ENQUIRY_TOPICS;

const MESSAGE_MAX_LENGTH = 2000;
const topicKeys = Object.keys(ENQUIRY_TOPICS) as [EnquiryTopic, ...EnquiryTopic[]];

const enquirySchema = z.object({
  name: nameSchema,
  email: emailSchema,
  phone: optionalPhoneSchema,
  topic: z.enum(topicKeys, { error: "Please choose what you need help with." }),
  message: z
    .string()
    .trim()
    .min(10, "Please tell us a little more (at least 10 characters).")
    .max(MESSAGE_MAX_LENGTH, `Please keep your message under ${MESSAGE_MAX_LENGTH} characters.`),
});

export type Enquiry = z.infer<typeof enquirySchema>;
export type EnquiryField = keyof Enquiry;
export type FieldErrors = Partial<Record<EnquiryField, string>>;

export const ENQUIRY_FIELDS = ["name", "email", "phone", "topic", "message"] as const;

export type ParseResult =
  | { ok: true; enquiry: Enquiry }
  | { ok: false; isSpam?: true; fieldErrors: FieldErrors };

export function parseEnquiry(formData: FormData): ParseResult {
  if (isHoneypotFilled(formData)) {
    return { ok: false, isSpam: true, fieldErrors: {} };
  }

  const result = enquirySchema.safeParse(readFields(formData, ENQUIRY_FIELDS));
  if (result.success) {
    return { ok: true, enquiry: result.data };
  }
  return { ok: false, fieldErrors: firstErrorPerField<EnquiryField>(result.error.issues) };
}

/** Sends a general enquiry as JSON to the configured webhook. */
export function deliverEnquiry(
  enquiry: Enquiry,
  options: DeliveryOptions,
): Promise<DeliveryResult> {
  return postJson(enquiry, options);
}
