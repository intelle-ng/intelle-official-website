import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import { ArrowRight, CalendarCheck } from "lucide-react";
import developmentSite from "@/assets/images/development-site.jpg";
import { bookingNav, company, contactNav } from "@/content/company";

export type CtaAction = { label: string; href: string };

type Props = {
  eyebrow?: string;
  heading?: string;
  /** Trailing words of the heading, shown in Intelle Red. */
  headingAccent?: string;
  subtitle?: string;
  primary?: CtaAction;
  /** Pass `null` to show a single button. */
  secondary?: CtaAction | null;
  image?: StaticImageData;
};

const BADGE_TEXT = "TITLE · ESCROW · SETTLEMENT · PROPERTY DATA · ";

const pillBase =
  "group inline-flex items-center justify-center gap-3 rounded-full bg-white px-7 py-4 text-base font-bold text-ink shadow-[0_10px_30px_-12px_rgba(0,0,0,0.6)] transition-colors duration-200 hover:bg-cloud active:translate-y-px";

/** Faint outline rings over the photo, like ripples spreading from the centre. */
function Rings() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1000 600"
      preserveAspectRatio="xMidYMid slice"
      className="pointer-events-none absolute inset-0 size-full stroke-white/15"
      fill="none"
    >
      {[110, 190, 280, 380, 490, 610].map((radius, index) => (
        <ellipse
          key={radius}
          cx={500 + index * 6}
          cy={330 - index * 4}
          rx={radius * 1.15}
          ry={radius * 0.82}
          transform={`rotate(${-12 + index * 5} 500 300)`}
          vectorEffect="non-scaling-stroke"
        />
      ))}
    </svg>
  );
}

/** Slowly rotating circular label in the corner of the card. */
function RotatingBadge() {
  return (
    <div
      aria-hidden="true"
      className="absolute right-8 bottom-8 hidden size-32 items-center justify-center md:flex lg:right-12 lg:bottom-12 lg:size-36"
    >
      <svg
        viewBox="0 0 120 120"
        className="absolute inset-0 size-full animate-spin-slow fill-white/85 motion-reduce:animate-none"
      >
        <defs>
          <path id="cta-badge-circle" d="M60,60 m-46,0 a46,46 0 1,1 92,0 a46,46 0 1,1 -92,0" />
        </defs>
        <text className="text-[9.2px] font-bold tracking-[0.18em]">
          <textPath href="#cta-badge-circle">{BADGE_TEXT}</textPath>
        </text>
      </svg>
      <span className="flex size-16 flex-col items-center justify-center rounded-full border border-white/30 lg:size-[4.5rem]">
        <span className="size-2.5 rounded-full bg-brand" />
        <span className="mt-1 text-[0.6rem] font-bold tracking-[0.2em] text-white uppercase">
          {company.shortName}
        </span>
      </span>
    </div>
  );
}

/**
 * Closing call-to-action shared by every page: a rounded photo card with a
 * large headline and two pill buttons.
 */
export function CtaBand({
  eyebrow = "Let's get started",
  heading = "Ready to make your next property deal",
  headingAccent = "secure?",
  subtitle = company.promise,
  primary = bookingNav,
  secondary = { label: "Send us a message", href: contactNav.href },
  image = developmentSite,
}: Props) {
  return (
    <section aria-labelledby="cta-heading" className="bg-ink p-3 sm:p-4">
      <div className="relative isolate flex min-h-[34rem] items-center justify-center overflow-hidden rounded-[1.75rem] sm:min-h-[40rem] sm:rounded-[2.25rem] lg:min-h-[46rem]">
        <Image
          src={image}
          alt=""
          fill
          placeholder="blur"
          sizes="100vw"
          className="-z-20 object-cover"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-linear-to-b from-ink/55 via-ink/45 to-ink/85"
        />
        <Rings />

        <div className="relative mx-auto max-w-5xl px-6 py-20 text-center sm:px-10">
          <p className="inline-flex items-center gap-2.5 rounded-full border border-white/25 bg-white/10 py-1.5 pr-5 pl-1.5 text-xs font-bold tracking-[0.2em] text-white uppercase backdrop-blur-sm sm:text-sm">
            <span className="inline-flex size-7 items-center justify-center rounded-full bg-brand-strong">
              <CalendarCheck aria-hidden="true" className="size-3.5" strokeWidth={2.2} />
            </span>
            {eyebrow}
          </p>

          <h2
            id="cta-heading"
            className="mt-8 font-display text-[2.6rem] leading-[1.04] font-light tracking-tight text-white sm:text-6xl lg:text-[5.25rem]"
          >
            {heading}
            {headingAccent && (
              <>
                {" "}
                <span className="font-normal text-brand">{headingAccent}</span>
              </>
            )}
          </h2>

          {subtitle && (
            <p className="mx-auto mt-7 max-w-2xl text-lg leading-relaxed text-paper/85 sm:text-xl">
              {subtitle}
            </p>
          )}

          <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-4">
            <Link href={primary.href} className={pillBase}>
              <span aria-hidden="true" className="size-2.5 rounded-full bg-brand" />
              {primary.label}
            </Link>
            {secondary && (
              <Link href={secondary.href} className={pillBase}>
                {secondary.label}
                <ArrowRight
                  aria-hidden="true"
                  className="size-4 transition-transform duration-200 group-hover:translate-x-1"
                />
              </Link>
            )}
          </div>
        </div>

        <RotatingBadge />
      </div>
    </section>
  );
}
