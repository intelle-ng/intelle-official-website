import Image, { type StaticImageData } from "next/image";
import { ShieldCheck } from "lucide-react";
import { RotatingBadge } from "@/components/ui/RotatingBadge";

type Props = {
  /** Short page name shown in the pill above the headline, e.g. "Contact". */
  label: string;
  /** The page's main statement (the page's h1). */
  title: string;
  intro: string;
  image: StaticImageData;
  /** CSS object-position for the photo, to keep its subject in frame. */
  imagePosition?: string;
  /** Extra classes for the photo, e.g. a colour filter. */
  imageClassName?: string;
};

/**
 * Top-of-page banner for inner pages: a tall rounded photo card framed in
 * Intelle White, with the text anchored bottom-left.
 */
export function PageHero({
  label,
  title,
  intro,
  image,
  imagePosition = "center",
  imageClassName = "",
}: Props) {
  return (
    <section aria-labelledby="page-heading" className="bg-paper p-3 sm:p-4">
      <div className="relative isolate flex min-h-[34rem] flex-col justify-end overflow-hidden rounded-[1.75rem] sm:min-h-[40rem] sm:rounded-[2.25rem] lg:min-h-[44rem] short:lg:min-h-[38rem]">
        <Image
          src={image}
          alt=""
          fill
          priority
          placeholder="blur"
          sizes="100vw"
          style={{ objectPosition: imagePosition }}
          className={`-z-20 object-cover ${imageClassName}`}
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-linear-to-t from-ink/85 via-ink/40 via-55% to-ink/20"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-linear-to-r from-ink/50 to-transparent to-70%"
        />

        <div className="px-6 pt-32 pb-10 [text-shadow:0_2px_18px_rgba(0,0,0,0.4)] sm:px-10 sm:pb-14 lg:px-16 lg:pr-56 lg:pb-16">
          <p className="animate-slide-up motion-reduce:animate-none inline-flex items-center gap-2.5 rounded-full border border-white/25 bg-white/10 py-1.5 pr-5 pl-1.5 text-xs font-bold tracking-[0.2em] text-white uppercase backdrop-blur-sm sm:text-sm">
            <span className="inline-flex size-7 items-center justify-center rounded-full bg-brand-strong">
              <ShieldCheck
                aria-hidden="true"
                className="size-3.5"
                strokeWidth={2.2}
              />
            </span>
            {label}
          </p>

          <h1
            id="page-heading"
            className="animate-slide-up [animation-delay:150ms] motion-reduce:animate-none mt-7 max-w-4xl font-display text-[2.6rem] leading-[1.04] font-light tracking-tight text-white sm:text-6xl lg:text-[5rem]"
          >
            {title}
          </h1>

          <p className="animate-slide-up [animation-delay:300ms] motion-reduce:animate-none mt-6 max-w-2xl text-lg leading-relaxed text-paper/90 sm:text-xl">
            {intro}
          </p>
        </div>

        <RotatingBadge />
      </div>
    </section>
  );
}
