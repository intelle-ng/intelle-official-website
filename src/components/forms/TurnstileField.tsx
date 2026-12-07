"use client";

import { useEffect, useRef } from "react";
import { Turnstile, type TurnstileInstance } from "@marsidev/react-turnstile";
import { TURNSTILE_FIELD, type TurnstileAction } from "@/lib/turnstile";

const SITE_KEY = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;

type Props = {
  /** Which form this is; the server rejects tokens issued for a different form. */
  action: TurnstileAction;
  /** Changes after every submission, so the single-use token is replaced. */
  resetSignal: unknown;
};

/**
 * Cloudflare Turnstile check. It adds a hidden `cf-turnstile-response` input to
 * the surrounding form. Renders nothing until a site key is configured.
 */
export function TurnstileField({ action, resetSignal }: Props) {
  const widgetRef = useRef<TurnstileInstance | undefined>(undefined);
  const initialSignal = useRef(resetSignal);

  // Each token can be verified only once, so ask for a fresh one after every submission.
  useEffect(() => {
    if (resetSignal !== initialSignal.current) widgetRef.current?.reset();
  }, [resetSignal]);

  if (!SITE_KEY) return null;

  return (
    // The widget is at least 300px wide; on the narrowest phones it's scaled down to fit.
    <div className="min-h-[65px] max-[374px]:origin-top-left max-[374px]:scale-[0.8]">
      <Turnstile
        ref={widgetRef}
        siteKey={SITE_KEY}
        options={{
          action,
          theme: "light",
          size: "flexible",
          responseFieldName: TURNSTILE_FIELD,
        }}
      />
    </div>
  );
}
