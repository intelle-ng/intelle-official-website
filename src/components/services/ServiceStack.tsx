import Image, { type StaticImageData } from "next/image";
import { Users } from "lucide-react";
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

function ServiceDetails({ service }: { service: ServiceCard }) {
  return (
    <div className="flex flex-col px-3 pb-5 sm:px-4 lg:py-6 lg:pr-8">
      <h3 className="font-display text-4xl leading-tight font-medium tracking-tight text-ink lg:text-5xl">
        {service.title}
      </h3>
      <p className="mt-3 text-xl font-medium text-brand-dark">
        {service.tagline}
      </p>
      <p className="mt-4 text-lg leading-relaxed text-ink/75">
        {service.description ?? service.summary}
      </p>

      <div className="mt-7 flex flex-wrap items-center gap-2">
        <span className="mr-1 inline-flex items-center gap-1.5 text-sm font-medium text-ink/60">
          <Users aria-hidden="true" className="size-4" />
          Best for
        </span>
        {service.audience.map((who) => (
          <span
            key={who}
            className="rounded-full border border-ink/10 bg-white px-3 py-1 text-sm text-ink/80"
          >
            {who}
          </span>
        ))}
      </div>

      <div className="mt-8 lg:mt-auto lg:pt-8">
        <PillLink href={service.action.href} variant="dark">
          {service.action.label}
        </PillLink>
      </div>
    </div>
  );
}

/**
 * Service lines as large cards that stack over each other while scrolling on
 * large screens, each sliding up over the one before; a plain list on smaller
 * screens. Cards are kept short enough to fit a laptop screen below the navbar.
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
          <article className="service-reveal group grid gap-6 rounded-[1.75rem] border border-ink/10 bg-mist p-3 sm:rounded-[2.25rem] sm:p-4 lg:grid-cols-[1fr_1.1fr] lg:gap-10">
            <div className="relative aspect-4/3 overflow-hidden rounded-[1.25rem] sm:rounded-[1.75rem] lg:aspect-auto lg:min-h-128">
              <Image
                src={service.image}
                alt=""
                fill
                placeholder="blur"
                sizes="(min-width: 1024px) 45vw, 100vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
              />
            </div>
            <ServiceDetails service={service} />
          </article>
        </li>
      ))}
    </ol>
  );
}
