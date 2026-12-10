import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
export type TextImageCard = {
  /** Short tag beside the dot, e.g. "Legal". */
  tag: string;
  title: string;
  /** One-line promise shown under the title, in red. */
  tagline: string;
  body: string;
  image: StaticImageData;
  imagePosition?: string;
  href: string;
  linkLabel: string;
  /** Extra words for screen readers so each card's link is distinct. */
  linkContext: string;
};

/** Text-and-photo cards, two per row on large screens; each turns dark on hover. */
export function TextImageCards({ cards }: { cards: readonly TextImageCard[] }) {
  return (
    <ul className="grid gap-5 lg:grid-cols-2">
      {cards.map((card) => (
        <li
          key={card.title}
          className="group relative grid gap-4 rounded-[1.75rem] bg-mist p-3 transition-colors duration-300 hover:bg-surface sm:grid-cols-[1.15fr_1fr] sm:rounded-[2.25rem] sm:p-4"
        >
          <div className="flex flex-col p-3 sm:p-5">
            <p className="flex items-center gap-2 text-sm font-bold tracking-[0.15em] text-brand-dark uppercase transition-colors duration-300 group-hover:text-brand">
              <span
                aria-hidden="true"
                className="size-2 rounded-full bg-current"
              />
              {card.tag}
            </p>
            <h3 className="mt-4 font-display text-2xl leading-tight font-medium tracking-tight text-ink transition-colors duration-300 group-hover:text-white sm:text-3xl">
              {card.title}
            </h3>
            <p className="mt-3 text-lg font-medium text-brand-dark transition-colors duration-300 group-hover:text-brand">
              {card.tagline}
            </p>
            <p className="mt-4 leading-relaxed text-ink/65 transition-colors duration-300 group-hover:text-paper/70">
              {card.body}
            </p>
            <Link
              href={card.href}
              className="mt-8 inline-flex w-fit items-center gap-2 border-b border-ink/20 pb-1.5 font-medium text-ink transition-colors duration-300 group-hover:border-white/30 group-hover:text-white after:absolute after:inset-0 after:content-[''] sm:mt-auto"
            >
              {card.linkLabel}
              <span className="sr-only"> {card.linkContext}</span>
              <ArrowUpRight aria-hidden="true" className="size-4" />
            </Link>
          </div>
          <div className="relative min-h-64 overflow-hidden rounded-[1.25rem] sm:min-h-80 sm:rounded-[1.75rem]">
            <Image
              src={card.image}
              alt=""
              fill
              placeholder="blur"
              sizes="(min-width: 1024px) 22vw, (min-width: 640px) 45vw, 100vw"
              style={{ objectPosition: card.imagePosition ?? "center" }}
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
            />
          </div>
        </li>
      ))}
    </ul>
  );
}
