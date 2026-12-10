import type { Pillar } from "@/content/company";
import { iconFor } from "@/components/ui/Icon";

/** White cards with a leaf-shaped icon and a short list; each turns dark on hover. */
export function PillarCards({ pillars }: { pillars: readonly Pillar[] }) {
  return (
    <ul className="grid gap-4 md:grid-cols-3 lg:gap-5">
      {pillars.map((pillar) => {
        const Icon = iconFor(pillar.icon);
        return (
          <li
            key={pillar.title}
            className="group flex flex-col rounded-[1.75rem] border border-ink/10 bg-white p-7 transition-colors duration-300 hover:border-surface hover:bg-surface sm:p-8"
          >
            <span
              aria-hidden="true"
              className="inline-flex size-16 items-center justify-center rounded-full rounded-bl-md bg-brand/10 text-brand-dark transition-colors duration-300 group-hover:bg-brand-strong group-hover:text-white"
            >
              <Icon className="size-6" strokeWidth={1.75} />
            </span>
            <h3 className="mt-10 font-display text-2xl font-medium tracking-tight text-ink transition-colors duration-300 group-hover:text-white">
              {pillar.title}
            </h3>
            <ul className="mt-5 space-y-2.5 border-t border-ink/10 pt-5 transition-colors duration-300 group-hover:border-white/15">
              {pillar.points.map((point) => (
                <li
                  key={point}
                  className="flex gap-3 text-ink/70 transition-colors duration-300 group-hover:text-paper/75"
                >
                  <span
                    aria-hidden="true"
                    className="mt-2.5 size-1.5 shrink-0 rounded-full bg-brand"
                  />
                  {point}
                </li>
              ))}
            </ul>
          </li>
        );
      })}
    </ul>
  );
}
