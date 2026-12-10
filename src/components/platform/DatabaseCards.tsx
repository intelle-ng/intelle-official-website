import {
  FileScan,
  Globe,
  History,
  LockKeyhole,
  type LucideIcon,
} from "lucide-react";
import type { DatabaseFeature } from "@/content/platform";

/** Icons in the same order as `database.features`. */
const featureIcons: readonly LucideIcon[] = [
  History,
  FileScan,
  LockKeyhole,
  Globe,
];

/** White statement cards: the feature's promise large, its name beneath a rule. */
export function DatabaseCards({
  features,
}: {
  features: readonly DatabaseFeature[];
}) {
  return (
    <ul className="grid gap-5 md:grid-cols-2">
      {features.map((feature, index) => {
        const Icon = featureIcons[index % featureIcons.length];
        return (
          <li
            key={feature.title}
            className="flex flex-col rounded-[1.75rem] bg-white p-7 sm:rounded-[2.25rem] sm:p-10"
          >
            <span
              aria-hidden="true"
              className="inline-flex size-14 items-center justify-center rounded-full rounded-bl-md bg-ink text-brand sm:size-16"
            >
              <Icon className="size-6" strokeWidth={1.75} />
            </span>
            <h3 className="order-last mt-10 border-t border-ink/10 pt-6 text-lg font-medium text-ink sm:text-xl">
              {feature.title}
            </h3>
            <p className="mt-8 flex-1 font-display text-2xl leading-snug font-light tracking-tight text-ink sm:text-3xl">
              {feature.detail}
            </p>
          </li>
        );
      })}
    </ul>
  );
}
