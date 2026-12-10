import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { ReactNode } from "react";

type Variant = "solid" | "outline" | "dark" | "light";
type Marker = "dot" | "arrow";

type Props = {
  href: string;
  children: ReactNode;
  /** `solid` is a white pill and `outline` a see-through one, both for photos; `dark` and `light` (outlined) are for light backgrounds. */
  variant?: Variant;
  /** A small dot before the label, or an arrow after it. */
  marker?: Marker;
};

const variantClass: Record<Variant, string> = {
  solid:
    "bg-white text-ink shadow-[0_10px_30px_-12px_rgba(0,0,0,0.6)] hover:bg-cloud",
  outline:
    "border border-white/40 bg-white/5 text-white backdrop-blur-sm hover:border-white hover:bg-white/15",
  dark: "bg-ink text-white hover:bg-brand-strong",
  light: "border border-ink/15 text-ink hover:border-ink hover:bg-white",
};

const dotClass: Record<Variant, string> = {
  solid: "bg-brand",
  outline: "bg-white",
  dark: "bg-brand",
  light: "bg-brand",
};

/** Rounded pill button: over photos (hero, call to action) or on light sections. */
export function PillLink({
  href,
  children,
  variant = "solid",
  marker = "dot",
}: Props) {
  return (
    <Link
      href={href}
      className={`group inline-flex shrink-0 items-center justify-center gap-3 rounded-full whitespace-nowrap px-7 py-4 text-base font-bold transition-colors duration-200 active:translate-y-px ${variantClass[variant]}`}
    >
      {marker === "dot" && (
        <span
          aria-hidden="true"
          className={`size-2.5 rounded-full ${dotClass[variant]}`}
        />
      )}
      {children}
      {marker === "arrow" && (
        <ArrowRight
          aria-hidden="true"
          className="size-4 transition-transform duration-200 group-hover:translate-x-1"
        />
      )}
    </Link>
  );
}
