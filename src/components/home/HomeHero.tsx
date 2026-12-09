import Image from "next/image";
import { ShieldCheck } from "lucide-react";
import skyline from "@/assets/images/hero-lagos-skyline.jpg";
import titleDeed from "@/assets/images/title-deed-keys.jpg";
import { PillLink } from "@/components/ui/PillLink";
import { RotatingBadge } from "@/components/ui/RotatingBadge";
import { bookingNav } from "@/content/company";

/**
 * Full-screen home hero: one photo in a rounded card framed in Intelle White.
 * Spacing tightens on phones and short laptop screens (`short:`) so the hero
 * and the strip beneath it fit one screen.
 */
export function HomeHero() {
  return (
    <section
      aria-labelledby="hero-heading"
      className="flex flex-1 flex-col bg-paper p-3 sm:p-4"
    >
      <div className="relative isolate flex flex-1 flex-col overflow-hidden rounded-[1.75rem] sm:rounded-[2.25rem]">
        <Image
          src={skyline}
          alt=""
          fill
          priority
          placeholder="blur"
          sizes="100vw"
          className="-z-20 object-cover object-[70%_center]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-linear-to-b from-ink/60 via-ink/35 to-ink/70"
        />

        <div className="mx-auto flex w-full max-w-6xl flex-1 flex-col items-center justify-center px-5 pt-26 pb-8 text-center [text-shadow:0_2px_18px_rgba(0,0,0,0.45)] short:max-sm:pt-22 short:max-sm:pb-5 sm:px-8 sm:pt-32 sm:pb-6 short:lg:pt-26 short:lg:pb-4">
          <p className="animate-slide-up motion-reduce:animate-none inline-flex short:max-sm:hidden items-center gap-2.5 rounded-full border border-white/25 bg-white/10 py-1.5 pr-5 pl-1.5 text-[0.7rem] font-bold tracking-[0.2em] text-white uppercase backdrop-blur-sm sm:text-sm">
            <span className="inline-flex size-7 items-center justify-center rounded-full bg-brand-strong">
              <ShieldCheck
                aria-hidden="true"
                className="size-3.5"
                strokeWidth={2.2}
              />
            </span>
            Title · Escrow · Settlement
          </p>

          <h1
            id="hero-heading"
            className="animate-slide-up [animation-delay:150ms] motion-reduce:animate-none mt-7 font-display text-[2.6rem] leading-[1.02] font-medium tracking-tight text-white short:max-sm:mt-0 short:max-sm:text-[2.2rem] sm:text-7xl lg:text-[5.75rem] short:lg:mt-5 short:lg:text-[4.75rem]"
          >
            Property you can trust.
            <span className="block text-brand">Close with confidence.</span>
          </h1>

          <p className="animate-slide-up [animation-delay:300ms] motion-reduce:animate-none mt-6 max-w-2xl text-base leading-relaxed text-paper/90 short:max-sm:mt-4 sm:mt-8 sm:text-xl short:lg:mt-5">
            Title &amp; escrow for Nigerian property. We verify title, hold
            funds in escrow and settle transactions for buyers, sellers,
            developers and landlords.
          </p>

          <div className="animate-slide-up [animation-delay:450ms] motion-reduce:animate-none mt-8 flex flex-col items-center gap-3 short:max-sm:mt-5 sm:mt-10 sm:flex-row sm:gap-4 short:lg:mt-7">
            <PillLink href={bookingNav.href}>{bookingNav.label}</PillLink>
            <PillLink href="/services" variant="outline">
              Explore our services
            </PillLink>
          </div>
        </div>

        {/* Bottom row (tablet and up): launch card and scroll cue; the badge floats bottom-right. */}
        <div className="animate-slide-up [animation-delay:600ms] motion-reduce:animate-none relative hidden items-end sm:flex sm:justify-between sm:px-8 sm:pb-8 lg:px-10 lg:pb-10 short:lg:pb-6">
          <div className="flex items-center gap-4 rounded-2xl border border-white/20 bg-white/10 p-2.5 pr-6 backdrop-blur-md sm:flex">
            <Image
              src={titleDeed}
              alt=""
              placeholder="blur"
              sizes="64px"
              className="size-14 rounded-xl object-cover lg:size-16"
            />
            <p className="text-left">
              <span className="block font-display text-xl font-medium text-white lg:text-2xl">
                Lagos &amp; Abuja
              </span>
              <span className="block text-sm text-paper/80">
                launching first, then all 36 states
              </span>
            </p>
          </div>

          <a
            href="#services-heading"
            className="absolute bottom-8 left-1/2 -translate-x-1/2 text-xs font-bold tracking-[0.25em] whitespace-nowrap text-white/80 uppercase transition-colors hover:text-white sm:bottom-8 sm:left-1/2 sm:-translate-x-1/2 lg:bottom-10 short:lg:bottom-6"
          >
            Scroll to explore
          </a>

          <RotatingBadge className="absolute right-8 bottom-8 hidden md:flex lg:right-10 lg:bottom-10 short:lg:bottom-6" />
        </div>
      </div>
    </section>
  );
}
