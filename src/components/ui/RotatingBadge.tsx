import { useId } from "react";
import { company } from "@/content/company";

const DEFAULT_TEXT = "TITLE · ESCROW · SETTLEMENT · PROPERTY DATA · ";

type Props = {
  /** Text that runs around the circle; end it with a separator so it loops cleanly. */
  text?: string;
  /** Positioning and visibility, e.g. "absolute right-8 bottom-8 hidden md:flex". */
  className?: string;
};

/** Slowly rotating circular label with the Intelle mark in the middle. Decorative. */
export function RotatingBadge({
  text = DEFAULT_TEXT,
  className = "absolute right-8 bottom-8 hidden md:flex lg:right-12 lg:bottom-12",
}: Props) {
  // Unique per instance, so two badges on one page don't share a path id.
  const pathId = `badge-circle-${useId().replace(/:/g, "")}`;

  return (
    <div
      aria-hidden="true"
      className={`size-32 items-center justify-center lg:size-36 ${className}`}
    >
      <svg
        viewBox="0 0 120 120"
        className="absolute inset-0 size-full animate-spin-slow fill-white/85 motion-reduce:animate-none"
      >
        <defs>
          <path
            id={pathId}
            d="M60,60 m-46,0 a46,46 0 1,1 92,0 a46,46 0 1,1 -92,0"
          />
        </defs>
        <text className="text-[9.2px] font-bold tracking-[0.18em]">
          <textPath href={`#${pathId}`}>{text}</textPath>
        </text>
      </svg>
      <span className="flex size-16 flex-col items-center justify-center rounded-full border border-white/30 lg:size-[4.5rem]">
        <span className="size-2.5 rounded-full bg-brand" />
        <span className="mt-1 text-[0.6rem] font-bold tracking-[0.2em] text-white uppercase">
          {company.shortName}
        </span>
      </span>
    </div>
  );
}
