export type DeliveryResult =
  | { ok: true }
  | { ok: false; reason: "not-configured" }
  | { ok: false; reason: "failed"; detail: string };

export type DeliveryOptions = {
  webhookUrl: string | undefined;
  fetchImpl?: typeof fetch;
};

const DELIVERY_TIMEOUT_MS = 10_000;

/** POSTs a JSON payload to a webhook (e.g. a CRM, Zapier, or email relay). Never throws. */
export async function postJson(
  payload: unknown,
  { webhookUrl, fetchImpl = fetch }: DeliveryOptions,
): Promise<DeliveryResult> {
  if (!webhookUrl) {
    return { ok: false, reason: "not-configured" };
  }

  try {
    const response = await fetchImpl(webhookUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(DELIVERY_TIMEOUT_MS),
    });

    if (!response.ok) {
      return { ok: false, reason: "failed", detail: `HTTP ${response.status}` };
    }
    return { ok: true };
  } catch (error: unknown) {
    const detail = error instanceof Error ? error.message : "Unknown error";
    return { ok: false, reason: "failed", detail };
  }
}
