/** Cloudflare's server-side endpoint for checking Turnstile tokens. */
export const TURNSTILE_VERIFY_URL =
  "https://challenges.cloudflare.com/turnstile/v0/siteverify";

/** Name of the hidden input the Turnstile widget adds to the form. */
export const TURNSTILE_FIELD = "cf-turnstile-response";

/** Widget `action` per form; the server checks a token was issued for the same form. */
export const TURNSTILE_ACTIONS = {
  contact: "contact",
  consultation: "consultation",
} as const;

export type TurnstileAction =
  (typeof TURNSTILE_ACTIONS)[keyof typeof TURNSTILE_ACTIONS];

const VERIFY_TIMEOUT_MS = 10_000;

export type TurnstileResult =
  | { ok: true }
  | { ok: false; reason: "missing-token" | "not-configured" }
  | { ok: false; reason: "rejected" | "unavailable"; detail: string };

export type TurnstileOptions = {
  secretKey: string | undefined;
  /** The widget's `action`, so a token from one form can't be replayed on another. */
  expectedAction: string;
  remoteIp?: string;
  /** Skip the check when no secret key is set. Only for local development. */
  allowUnconfigured?: boolean;
  fetchImpl?: typeof fetch;
};

type SiteverifyResponse = {
  success: boolean;
  "error-codes"?: string[];
  action?: string;
};

/** Checks a Turnstile token with Cloudflare. Fails closed and never throws. */
export async function verifyTurnstile(
  token: string,
  {
    secretKey,
    expectedAction,
    remoteIp,
    allowUnconfigured = false,
    fetchImpl = fetch,
  }: TurnstileOptions,
): Promise<TurnstileResult> {
  if (!secretKey) {
    return allowUnconfigured
      ? { ok: true }
      : { ok: false, reason: "not-configured" };
  }
  if (!token) {
    return { ok: false, reason: "missing-token" };
  }

  const body = new URLSearchParams({ secret: secretKey, response: token });
  if (remoteIp) body.set("remoteip", remoteIp);

  try {
    const response = await fetchImpl(TURNSTILE_VERIFY_URL, {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: body.toString(),
      signal: AbortSignal.timeout(VERIFY_TIMEOUT_MS),
    });
    if (!response.ok) {
      return {
        ok: false,
        reason: "unavailable",
        detail: `HTTP ${response.status}`,
      };
    }

    const result = (await response.json()) as SiteverifyResponse;
    if (!result.success) {
      const codes = result["error-codes"]?.join(", ") || "unknown";
      return { ok: false, reason: "rejected", detail: codes };
    }
    // Live keys echo the widget's action; Cloudflare's test keys return none.
    if (result.action && result.action !== expectedAction) {
      return { ok: false, reason: "rejected", detail: "action-mismatch" };
    }
    return { ok: true };
  } catch (error: unknown) {
    const detail = error instanceof Error ? error.message : "Unknown error";
    return { ok: false, reason: "unavailable", detail };
  }
}

/** Visitor-facing message for a failed check. */
export function turnstileErrorMessage(
  result: Exclude<TurnstileResult, { ok: true }>,
): string {
  switch (result.reason) {
    case "missing-token":
      return "Please complete the security check before sending.";
    case "rejected":
      return "The security check didn't go through. Please try it again.";
    default:
      return "We couldn't run the security check just now. Please try again in a few minutes.";
  }
}
