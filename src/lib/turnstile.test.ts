import { describe, expect, it, vi } from "vitest";
import { TURNSTILE_VERIFY_URL, verifyTurnstile } from "@/lib/turnstile";

function jsonResponse(body: unknown, status = 200): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json" },
  });
}

const base = { secretKey: "secret", expectedAction: "contact" } as const;

describe("verifyTurnstile", () => {
  it("passes when Cloudflare confirms the token for the expected action", async () => {
    const fetchImpl = vi
      .fn()
      .mockResolvedValue(
        jsonResponse({ success: true, "error-codes": [], action: "contact" }),
      );

    const result = await verifyTurnstile("token-123", {
      ...base,
      remoteIp: "203.0.113.9",
      fetchImpl,
    });

    expect(result).toEqual({ ok: true });
    const [url, init] = fetchImpl.mock.calls[0];
    expect(url).toBe(TURNSTILE_VERIFY_URL);
    const sent = new URLSearchParams(init.body as string);
    expect(sent.get("secret")).toBe("secret");
    expect(sent.get("response")).toBe("token-123");
    expect(sent.get("remoteip")).toBe("203.0.113.9");
  });

  it("fails without calling Cloudflare when the token is missing", async () => {
    const fetchImpl = vi.fn();

    const result = await verifyTurnstile("", { ...base, fetchImpl });

    expect(result).toEqual({ ok: false, reason: "missing-token" });
    expect(fetchImpl).not.toHaveBeenCalled();
  });

  it("rejects a token Cloudflare says is invalid or already used", async () => {
    const fetchImpl = vi.fn().mockResolvedValue(
      jsonResponse({
        success: false,
        "error-codes": ["timeout-or-duplicate"],
      }),
    );

    const result = await verifyTurnstile("used", { ...base, fetchImpl });

    expect(result).toEqual({
      ok: false,
      reason: "rejected",
      detail: "timeout-or-duplicate",
    });
  });

  it("rejects a valid token that was issued for a different form", async () => {
    const fetchImpl = vi.fn().mockResolvedValue(
      jsonResponse({
        success: true,
        "error-codes": [],
        action: "consultation",
      }),
    );

    const result = await verifyTurnstile("token", { ...base, fetchImpl });

    expect(result).toEqual({
      ok: false,
      reason: "rejected",
      detail: "action-mismatch",
    });
  });

  it("accepts a confirmed token when Cloudflare returns no action (test keys)", async () => {
    const fetchImpl = vi
      .fn()
      .mockResolvedValue(
        jsonResponse({ success: true, "error-codes": [], action: "" }),
      );

    const result = await verifyTurnstile("token", { ...base, fetchImpl });

    expect(result).toEqual({ ok: true });
  });

  it("reports unavailable when Cloudflare returns a server error", async () => {
    const fetchImpl = vi.fn().mockResolvedValue(jsonResponse({}, 503));

    const result = await verifyTurnstile("token", { ...base, fetchImpl });

    expect(result).toEqual({
      ok: false,
      reason: "unavailable",
      detail: "HTTP 503",
    });
  });

  it("reports unavailable when the request itself fails", async () => {
    const fetchImpl = vi.fn().mockRejectedValue(new Error("network down"));

    const result = await verifyTurnstile("token", { ...base, fetchImpl });

    expect(result).toEqual({
      ok: false,
      reason: "unavailable",
      detail: "network down",
    });
  });

  it("fails closed when no secret key is configured", async () => {
    const result = await verifyTurnstile("token", {
      secretKey: undefined,
      expectedAction: "contact",
    });

    expect(result).toEqual({ ok: false, reason: "not-configured" });
  });

  it("skips the check without a secret key when explicitly allowed (local development)", async () => {
    const fetchImpl = vi.fn();

    const result = await verifyTurnstile("", {
      secretKey: undefined,
      expectedAction: "contact",
      allowUnconfigured: true,
      fetchImpl,
    });

    expect(result).toEqual({ ok: true });
    expect(fetchImpl).not.toHaveBeenCalled();
  });
});
