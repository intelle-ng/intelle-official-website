import { z } from "zod";
import {
  blankToUndefined,
  emailSchema,
  firstErrorPerField,
  isHoneypotFilled,
  nameSchema,
  phoneSchema,
  readFields,
} from "@/lib/form-data";
import { postJson, type DeliveryOptions, type DeliveryResult } from "@/lib/webhook";

export const CONSULTATION_TOPICS = {
  buying: "Buying a property",
  offPlan: "Buying off-plan",
  selling: "Selling a property",
  developer: "Developer escrow & compliance",
  rental: "Renting or letting",
  partnership: "Partnership",
  other: "Something else",
} as const;

export const MEETING_FORMATS = {
  video: { label: "Video call", detail: "We'll send a meeting link" },
  phone: { label: "Phone call", detail: "We'll call the number you give" },
  inPerson: { label: "In person", detail: "Lagos or Abuja, confirmed when we reply" },
} as const;

/** Times are West Africa Time (WAT, UTC+1). */
export const TIME_WINDOWS = {
  morning: "Morning · 9am – 12pm",
  afternoon: "Afternoon · 12pm – 3pm",
  lateAfternoon: "Late afternoon · 3pm – 5pm",
} as const;

/** How far ahead a consultation can be requested. */
export const BOOKING_WINDOW_DAYS = 90;

const LOCATION_MAX_LENGTH = 120;
const NOTES_MAX_LENGTH = 1500;
const ISO_DATE = /^\d{4}-\d{2}-\d{2}$/;
const MS_PER_DAY = 86_400_000;

type Keys<T> = [keyof T & string, ...(keyof T & string)[]];
const keysOf = <T extends object>(record: T) => Object.keys(record) as Keys<T>;

/** Today's date (YYYY-MM-DD) in Lagos, which is what "today" means to our clients. */
export function todayInLagos(now: Date): string {
  return new Intl.DateTimeFormat("en-CA", { timeZone: "Africa/Lagos" }).format(now);
}

function toUtcDay(isoDate: string): number | null {
  if (!ISO_DATE.test(isoDate)) return null;
  const time = Date.parse(`${isoDate}T00:00:00Z`);
  // Date.parse rolls invalid days over (e.g. 02-31), so round-trip to confirm it's a real date.
  if (Number.isNaN(time) || new Date(time).toISOString().slice(0, 10) !== isoDate) return null;
  return time / MS_PER_DAY;
}

function buildSchema(today: string) {
  const todayDay = toUtcDay(today) ?? 0;

  return z.object({
    name: nameSchema,
    email: emailSchema,
    phone: phoneSchema,
    topic: z.enum(keysOf(CONSULTATION_TOPICS), {
      error: "Please choose what you'd like to discuss.",
    }),
    format: z.enum(keysOf(MEETING_FORMATS), { error: "Please choose how you'd like to meet." }),
    date: z.string().superRefine((value, ctx) => {
      const day = toUtcDay(value);
      if (day === null) {
        ctx.addIssue({ code: "custom", message: "Please choose a preferred date." });
      } else if (day < todayDay) {
        ctx.addIssue({ code: "custom", message: "Please choose today or a later date." });
      } else if (day > todayDay + BOOKING_WINDOW_DAYS) {
        ctx.addIssue({
          code: "custom",
          message: `Please choose a date within the next ${BOOKING_WINDOW_DAYS} days.`,
        });
      }
    }),
    timeWindow: z.enum(keysOf(TIME_WINDOWS), { error: "Please choose a preferred time." }),
    location: z
      .string()
      .trim()
      .max(LOCATION_MAX_LENGTH, `Please keep the location under ${LOCATION_MAX_LENGTH} characters.`)
      .transform(blankToUndefined),
    notes: z
      .string()
      .trim()
      .max(NOTES_MAX_LENGTH, `Please keep your notes under ${NOTES_MAX_LENGTH} characters.`)
      .transform(blankToUndefined),
  });
}

export type Consultation = z.infer<ReturnType<typeof buildSchema>>;
export type ConsultationField = keyof Consultation;
export type ConsultationFieldErrors = Partial<Record<ConsultationField, string>>;

export const CONSULTATION_FIELDS = [
  "name",
  "email",
  "phone",
  "topic",
  "format",
  "date",
  "timeWindow",
  "location",
  "notes",
] as const satisfies readonly ConsultationField[];

export type ConsultationParseResult =
  | { ok: true; consultation: Consultation }
  | { ok: false; isSpam?: true; fieldErrors: ConsultationFieldErrors };

export function parseConsultation(
  formData: FormData,
  { today }: { today: string },
): ConsultationParseResult {
  if (isHoneypotFilled(formData)) {
    return { ok: false, isSpam: true, fieldErrors: {} };
  }

  const result = buildSchema(today).safeParse(readFields(formData, CONSULTATION_FIELDS));
  if (result.success) {
    return { ok: true, consultation: result.data };
  }
  return { ok: false, fieldErrors: firstErrorPerField<ConsultationField>(result.error.issues) };
}

/** Sends a booking request to the webhook, tagged so it can be told apart from enquiries. */
export function deliverConsultation(
  consultation: Consultation,
  options: DeliveryOptions,
): Promise<DeliveryResult> {
  return postJson({ type: "consultation", ...consultation }, options);
}
