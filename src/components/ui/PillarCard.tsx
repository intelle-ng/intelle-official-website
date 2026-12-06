import type { ReactNode } from "react";
import { IconBadge, type IconName } from "@/components/ui/Icon";

type Props = {
  title: string;
  icon: IconName;
  points: readonly string[];
  children?: ReactNode;
  id?: string;
};

/** The deck's signature card: red left rail, icon disc, serif title, bullet list. */
export function PillarCard({ title, icon, points, children, id }: Props) {
  return (
    <article
      id={id}
      className="relative flex scroll-mt-28 flex-col border border-line border-l-[6px] border-l-brand bg-surface p-7 transition-colors duration-300 hover:border-brand/40 hover:border-l-brand sm:p-8"
    >
      <IconBadge name={icon} />
      <h3 className="mt-6 font-display text-2xl font-bold text-brand">{title}</h3>
      {children && (
        <div className="mt-3 text-base leading-relaxed text-paper/80">
          {children}
        </div>
      )}
      <ul className="mt-5 space-y-2.5">
        {points.map((point) => (
          <li key={point} className="flex gap-3 text-paper/95">
            <span
              aria-hidden="true"
              className="mt-2.5 size-1.5 shrink-0 rounded-full bg-brand"
            />
            {point}
          </li>
        ))}
      </ul>
    </article>
  );
}
