import Image, { type StaticImageData } from "next/image";
import { Check } from "lucide-react";
import { PillLink } from "@/components/ui/PillLink";
import type { NavItem } from "@/content/company";
import type { ServiceLine } from "@/content/services";

export type ServiceCard = ServiceLine & {
  image: StaticImageData;
  action: NavItem;
};

/** Extra top offset per card, so each stacked card leaves the one beneath peeking out. */
const STACK_STEP_REM = 1.75;
/** Clears the floating navbar. */
const STACK_TOP_REM = 7;

/**
 * Service lines as large cards that stack over each other while scrolling on
 * large screens; a plain list on smaller ones.
 */
export function ServiceStack({
  services,
}: {
  services: readonly ServiceCard[];
}) {
  return (
    <ol className="space-y-6 lg:space-y-10">
      {services.map((service, index) => (
        <li
          key={service.id}
          id={service.id}
          className="lg:sticky"
          style={{ top: `${STACK_TOP_REM + index * STACK_STEP_REM}rem` }}
        >
          <article className="grid gap-6 rounded-[1.75rem] border border-ink/10 bg-cloud p-3 shadow-[0_-12px_40px_-24px_rgba(0,0,0,0.35)] sm:rounded-[2.25rem] sm:p-4 lg:grid-cols-[1.15fr_1fr] lg:gap-10">
            <div className="relative aspect-[4/3] overflow-hidden rounded-[1.25rem] sm:rounded-[1.75rem] lg:aspect-auto lg:min-h-[30rem]">
              <Image
                src={service.image}
                alt=""
                fill
                placeholder="blur"
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover"
              />
            </div>

            <div className="flex flex-col px-3 pb-5 sm:px-4 lg:py-8 lg:pr-8">
              <h3 className="font-display text-4xl leading-tight font-medium tracking-tight text-ink lg:text-5xl">
                {service.title}
              </h3>
              <p className="mt-5 text-xl leading-relaxed text-ink/85">
                {service.summary}
              </p>
              <ul className="mt-6 flex flex-wrap gap-2">
                {service.points.map((point) => (
                  <li
                    key={point}
                    className="inline-flex items-center gap-1.5 rounded-full border border-ink/10 bg-white px-3.5 py-1.5 text-sm text-ink/80"
                  >
                    <Check
                      aria-hidden="true"
                      className="size-3.5 text-brand-dark"
                      strokeWidth={2.5}
                    />
                    {point}
                  </li>
                ))}
              </ul>
              <div className="mt-8 lg:mt-auto lg:pt-8">
                <PillLink href={service.action.href} variant="dark">
                  {service.action.label}
                </PillLink>
              </div>
            </div>
          </article>
        </li>
      ))}
    </ol>
  );
}
