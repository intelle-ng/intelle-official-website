import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { PlatformSystem } from "@/content/platform";

export type SystemCard = PlatformSystem & {
  image: StaticImageData;
  imagePosition?: string;
  imageClassName?: string;
  href: string;
};

/**
 * Tall photo cards, two per row; an odd last card spans the full width.
 * Text sits at the bottom over a dark fade.
 */
export function SystemCards({ systems }: { systems: readonly SystemCard[] }) {
  const lastIndex = systems.length - 1;
  const isOdd = systems.length % 2 === 1;

  return (
    <ul className="grid gap-5 md:grid-cols-2">
      {systems.map((system, index) => {
        const isWide = isOdd && index === lastIndex;
        return (
          <li
            key={system.title}
            className={`group relative isolate flex min-h-[34rem] flex-col justify-between overflow-hidden rounded-[1.75rem] p-5 text-white sm:rounded-[2.25rem] sm:p-7 ${
              isWide ? "md:col-span-2 md:min-h-[32rem]" : "lg:min-h-[44rem]"
            }`}
          >
            <Image
              src={system.image}
              alt=""
              fill
              placeholder="blur"
              sizes={
                isWide
                  ? "(min-width: 1280px) 1216px, 100vw"
                  : "(min-width: 768px) 50vw, 100vw"
              }
              style={{ objectPosition: system.imagePosition ?? "center" }}
              className={`-z-20 object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04] motion-reduce:transition-none motion-reduce:group-hover:scale-100 ${system.imageClassName ?? ""}`}
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 -z-10 bg-linear-to-b from-ink/25 via-ink/20 via-40% to-ink/90"
            />

            <div className="flex items-start justify-between gap-4">
              <span className="rounded-full border border-white/25 bg-white/10 px-4 py-1.5 text-xs font-bold tracking-[0.2em] uppercase backdrop-blur-sm sm:text-sm">
                {system.tag}
              </span>
              <Link
                href={system.href}
                aria-label={`Ask about the ${system.title}`}
                className="inline-flex size-12 shrink-0 items-center justify-center rounded-full bg-white/15 backdrop-blur-sm transition-colors duration-300 group-hover:bg-brand-strong after:absolute after:inset-0 after:content-['']"
              >
                <ArrowUpRight aria-hidden="true" className="size-5" />
              </Link>
            </div>

            <div className="max-w-2xl [text-shadow:0_2px_14px_rgba(0,0,0,0.35)]">
              <p className="text-xs font-bold tracking-[0.2em] text-paper/75 uppercase sm:text-sm">
                {system.eyebrow}
              </p>
              <h3 className="mt-3 font-display text-3xl leading-tight font-medium tracking-tight sm:text-4xl">
                {system.title}
              </h3>
              <p className="mt-3 leading-relaxed text-paper/85 sm:text-lg">
                {system.summary}
              </p>
              <ul className="mt-6 flex flex-wrap gap-2 border-t border-white/25 pt-6 [text-shadow:none]">
                {system.points.map((point) => (
                  <li
                    key={point}
                    className="rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 text-sm text-white backdrop-blur-sm"
                  >
                    {point}
                  </li>
                ))}
              </ul>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
