import { z } from "zod";

const PHONE_PATTERN = /^\+?[0-9 ()-]{7,20}$/;

/** Field schemas shared by every public form. */
export const nameSchema = z
  .string()
  .trim()
  .min(2, "Please enter your full name.")
  .max(100, "Please shorten your name to 100 characters.");

export const emailSchema = z
  .string()
  .trim()
  .email("Please enter a valid email address.");

export const phoneSchema = z
  .string()
  .trim()
  .min(1, "Please enter a phone number so we can reach you.")
  .regex(PHONE_PATTERN, "Please enter a valid phone number.");

export const optionalPhoneSchema = z
  .string()
  .trim()
  .transform((value) => blankToUndefined(value))
  .pipe(
    z
      .string()
      .regex(PHONE_PATTERN, "Please enter a valid phone number.")
      .optional(),
  );

/** Name of the hidden field bots tend to fill in; real visitors never see it. */
export const HONEYPOT_FIELD = "website";

/** Reads a text field from submitted form data, treating missing or file values as empty. */
export function readText(formData: FormData, key: string): string {
  const value = formData.get(key);
  return typeof value === "string" ? value : "";
}

export function isHoneypotFilled(formData: FormData): boolean {
  return readText(formData, HONEYPOT_FIELD) !== "";
}

/** Reads the named text fields into a plain object, e.g. to echo values back after an error. */
export function readFields<K extends string>(
  formData: FormData,
  keys: readonly K[],
): Record<K, string> {
  return Object.fromEntries(
    keys.map((key) => [key, readText(formData, key)]),
  ) as Record<K, string>;
}

/** Collapses Zod issues into one message per field (the first one reported). */
export function firstErrorPerField<K extends string>(
  issues: readonly z.core.$ZodIssue[],
): Partial<Record<K, string>> {
  return issues.reduce<Partial<Record<K, string>>>((errors, issue) => {
    const field = issue.path[0] as K;
    return errors[field] ? errors : { ...errors, [field]: issue.message };
  }, {});
}

/** Shared optional free-text field: blank input becomes `undefined`. */
export function blankToUndefined(value: string): string | undefined {
  return value === "" ? undefined : value;
}
