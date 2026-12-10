import { ShieldCheck } from "lucide-react";

/** Small pill label above section headlines on light backgrounds. */
export function SectionPill({ children }: { children: string }) {
  return (
    <p className="inline-flex w-fit items-center gap-2.5 rounded-full border border-ink/10 bg-white py-1.5 pr-5 pl-1.5 text-xs font-bold tracking-[0.2em] text-ink uppercase sm:text-sm">
      <span className="inline-flex size-7 items-center justify-center rounded-full bg-brand-strong text-white">
        <ShieldCheck
          aria-hidden="true"
          className="size-3.5"
          strokeWidth={2.2}
        />
      </span>
      {children}
    </p>
  );
}
