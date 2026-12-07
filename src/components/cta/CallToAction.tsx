import Image, { type StaticImageData } from "next/image";
import { CalendarCheck } from "lucide-react";
import ctaBackground from "@/assets/images/cta-bg.jpg";
import { CtaRings } from "@/components/cta/CtaRings";
import { PillLink } from "@/components/ui/PillLink";
import { RotatingBadge } from "@/components/ui/RotatingBadge";
import {
  bookingNav,
  company,
  contactNav,
  type NavItem,
} from "@/content/company";

type Props = {
  eyebrow?: string;
  heading?: string;
  /** Trailing words of the heading, shown in Intelle Red. */
  headingAccent?: string;
  subtitle?: string;
  primary?: NavItem;
  /** Pass `null` to show a single button. */
  secondary?: NavItem | null;
  image?: StaticImageData;
};

/**
 * Closing call to action shared by every page: a rounded photo card, framed in
 * Intelle White, with a large headline and two pill buttons.
 */
export function CallToAction({
  eyebrow = "Let's get started",
  heading = "Ready to make your next property deal",
  headingAccent = "secure?",
  subtitle = company.promise,
  primary = bookingNav,
  secondary = { label: "Send us a message", href: contactNav.href },
  image = ctaBackground,
}: Props) {
  return (
    <section aria-labelledby="cta-heading" className="bg-paper p-3 sm:p-4">
      <div className="relative isolate flex min-h-[30rem] items-center justify-center overflow-hidden rounded-[1.75rem] sm:min-h-[32rem] sm:rounded-[2.25rem] lg:min-h-[35rem]">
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
          className="absolute inset-0 -z-10 bg-linear-to-b from-ink/55 via-ink/45 to-ink/70"
        />
        <CtaRings />

        <div className="relative mx-auto max-w-5xl px-6 py-14 text-center [text-shadow:0_2px_18px_rgba(0,0,0,0.55)] sm:px-10">
          <p className="inline-flex items-center gap-2.5 rounded-full border border-white/25 bg-white/10 py-1.5 pr-5 pl-1.5 text-xs font-bold tracking-[0.2em] text-white uppercase backdrop-blur-sm sm:text-sm">
            <span className="inline-flex size-7 items-center justify-center rounded-full bg-brand-strong">
              <CalendarCheck
                aria-hidden="true"
                className="size-3.5"
                strokeWidth={2.2}
              />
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
            <PillLink href={primary.href}>{primary.label}</PillLink>
            {secondary && (
              <PillLink href={secondary.href} marker="arrow">
                {secondary.label}
              </PillLink>
            )}
          </div>
        </div>

        <RotatingBadge />
      </div>
    </section>
  );
}
