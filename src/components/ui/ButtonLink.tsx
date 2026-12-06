import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { ReactNode } from "react";

type Props = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "ghost";
};

const variants = {
  primary:
    "bg-brand-strong text-white shadow-[0_10px_30px_-12px_rgba(240,53,46,0.55)] hover:bg-brand-dark",
  ghost:
    "border border-brand/50 text-paper hover:border-brand hover:bg-brand/10",
} as const;

export function ButtonLink({ href, children, variant = "primary" }: Props) {
  return (
    <Link
      href={href}
      className={`group inline-flex items-center gap-2 rounded-sm px-6 py-3.5 text-base font-bold transition-colors duration-200 active:translate-y-px ${variants[variant]}`}
    >
      {children}
      <ArrowRight
        aria-hidden="true"
        className="size-4 transition-transform duration-200 group-hover:translate-x-1"
      />
    </Link>
  );
}
