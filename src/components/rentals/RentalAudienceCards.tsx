import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export type RentalAudience = {
  label: string;
  title: string;
  points: readonly string[];
  image: StaticImageData;
  imagePosition?: string;
  href: string;
  linkLabel: string;
};

/** Tall photo cards, one per audience, with what each side gets listed over the photo. */
export function RentalAudienceCards({
  audiences,
}: {
  audiences: readonly RentalAudience[];
}) {
  return (
    <ul className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
      {audiences.map((audience) => (
        <li
          key={audience.label}
          className="group relative isolate flex min-h-[34rem] flex-col justify-between overflow-hidden rounded-[1.75rem] p-5 text-white sm:rounded-[2.25rem] sm:p-6 lg:min-h-[42rem]"
        >
          <Image
            src={audience.image}
            alt=""
            fill
            placeholder="blur"
            sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
            style={{ objectPosition: audience.imagePosition ?? "center" }}
            className="-z-20 object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 -z-10 bg-linear-to-b from-ink/30 via-ink/35 via-40% to-ink/90"
          />

          <div className="flex items-start justify-between gap-4">
            <span className="rounded-full border border-white/25 bg-white/10 px-4 py-1.5 text-xs font-bold tracking-[0.2em] uppercase backdrop-blur-sm sm:text-sm">
              {audience.label}
            </span>
            <Link
              href={audience.href}
              aria-label={audience.linkLabel}
              className="inline-flex size-12 shrink-0 items-center justify-center rounded-full bg-white/15 backdrop-blur-sm transition-colors duration-300 group-hover:bg-brand-strong after:absolute after:inset-0 after:content-['']"
            >
              <ArrowUpRight aria-hidden="true" className="size-5" />
            </Link>
          </div>

          <div className="[text-shadow:0_2px_14px_rgba(0,0,0,0.35)]">
            <h3 className="font-display text-3xl leading-tight font-medium tracking-tight sm:text-[2rem]">
              {audience.title}
            </h3>
            <ul className="mt-5 space-y-2 border-t border-white/25 pt-5">
              {audience.points.map((point) => (
                <li key={point} className="flex gap-3 text-paper/85">
                  <span
                    aria-hidden="true"
                    className="mt-2.5 size-1.5 shrink-0 rounded-full bg-brand"
                  />
                  {point}
                </li>
              ))}
            </ul>
          </div>
        </li>
      ))}
    </ul>
  );
}
