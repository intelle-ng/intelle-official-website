"use client";

import { useEffect, useRef, useState } from "react";
import { counterText, hasCounter } from "@/lib/counter";

const DURATION_MS = 1800;

/** Fast at first, settling gently on the final value. */
function easeOutCubic(t: number): number {
  return 1 - (1 - t) ** 3;
}

/**
 * Shows a figure such as "36 + FCT" counting up from zero the first time it
 * scrolls into view. Screen readers and search engines get the final value;
 * people who prefer reduced motion see it straight away.
 */
export function CountUp({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const element = ref.current;
    if (!element || !hasCounter(value)) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let frame = 0;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        const start = performance.now();
        const tick = (now: number) => {
          const t = Math.min(1, (now - start) / DURATION_MS);
          setProgress(easeOutCubic(t));
          if (t < 1) frame = requestAnimationFrame(tick);
        };
        frame = requestAnimationFrame(tick);
      },
      { threshold: 0.6 },
    );
    observer.observe(element);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [value]);

  return (
    <span ref={ref} className="relative inline-grid">
      <span className="sr-only">{value}</span>
      {/* The final value keeps the width steady while counting, and is the one shown with reduced motion. */}
      <span
        aria-hidden="true"
        className="invisible col-start-1 row-start-1 motion-reduce:visible"
      >
        {value}
      </span>
      <span
        aria-hidden="true"
        className="col-start-1 row-start-1 tabular-nums motion-reduce:hidden"
      >
        {counterText(value, progress)}
      </span>
    </span>
  );
}
