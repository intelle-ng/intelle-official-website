import { headers } from "next/headers";
import { readText } from "@/lib/form-data";
import {
  TURNSTILE_FIELD,
  turnstileErrorMessage,
  verifyTurnstile,
  type TurnstileAction,
} from "@/lib/turnstile";

/** The visitor's IP as reported by Cloudflare or the hosting proxy, if any. */
async function visitorIp(): Promise<string | undefined> {
  const requestHeaders = await headers();
  return (
    requestHeaders.get("cf-connecting-ip") ??
    requestHeaders.get("x-forwarded-for")?.split(",")[0]?.trim() ??
    undefined
  );
}

/**
 * Verifies the Turnstile token submitted with a form. Returns `null` when the
 * visitor passed, otherwise a message to show them. Call from server actions only.
 */
export async function checkTurnstile(
  formData: FormData,
  expectedAction: TurnstileAction,
): Promise<string | null> {
  const result = await verifyTurnstile(readText(formData, TURNSTILE_FIELD), {
    secretKey: process.env.TURNSTILE_SECRET_KEY,
    expectedAction,
    remoteIp: await visitorIp(),
    // Lets the forms work locally before keys exist; production always requires them.
    allowUnconfigured: process.env.NODE_ENV !== "production",
  });

  if (result.ok) return null;

  console.error(
    `[turnstile] ${expectedAction} check failed:`,
    "detail" in result ? `${result.reason} (${result.detail})` : result.reason,
  );
  return turnstileErrorMessage(result);
}
