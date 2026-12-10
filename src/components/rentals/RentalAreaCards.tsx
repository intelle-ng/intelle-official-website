import {
  CalendarClock,
  FilePen,
  UserCheck,
  Vault,
  type LucideIcon,
} from "lucide-react";
import type { RentalArea } from "@/content/rentals";

const areaIcons: Record<RentalArea["icon"], LucideIcon> = {
  verify: UserCheck,
  escrow: Vault,
  agreement: FilePen,
  renewal: CalendarClock,
};

/** White cards with a leaf-shaped icon that turn dark on hover or focus. */
export function RentalAreaCards({ areas }: { areas: readonly RentalArea[] }) {
  return (
    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
      {areas.map((area) => {
        const Icon = areaIcons[area.icon];
        return (
          <li
            key={area.title}
            className="group flex min-h-80 flex-col justify-between rounded-[1.75rem] border border-ink/10 bg-white p-7 transition-colors duration-300 hover:border-surface hover:bg-surface sm:p-8 lg:min-h-96"
          >
            <span
              aria-hidden="true"
              className="inline-flex size-16 items-center justify-center rounded-full rounded-bl-md bg-brand/10 text-brand-dark transition-colors duration-300 group-hover:bg-brand-strong group-hover:text-white"
            >
              <Icon className="size-6" strokeWidth={1.75} />
            </span>
            <div className="mt-12">
              <h3 className="font-display text-2xl font-medium tracking-tight text-ink transition-colors duration-300 group-hover:text-white">
                {area.title}
              </h3>
              <p className="mt-3 leading-relaxed text-ink/65 transition-colors duration-300 group-hover:text-paper/75">
                {area.detail}
              </p>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
