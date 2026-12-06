import { HeroSlideshow } from "@/components/home/HeroSlideshow";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { bookingNav, company } from "@/content/company";

export function HomeHero() {
  return (
    <section
      aria-labelledby="hero-heading"
      className="group/slides relative isolate flex flex-1 flex-col overflow-hidden"
    >
      <HeroSlideshow />

      {/* Spacing tightens on phones and on short laptop screens (`short:`) so hero + strip fit one screen. */}
      <div className="mx-auto flex w-full max-w-7xl flex-1 flex-col justify-end px-5 pt-26 pb-16 short:max-sm:pt-22 short:max-sm:pb-12 sm:px-8 sm:pt-32 sm:pb-20 lg:pt-36 lg:pb-24 short:lg:pt-28 short:lg:pb-14">
        <p className="flex items-center gap-3 text-xs font-bold tracking-[0.22em] whitespace-nowrap text-brand uppercase sm:text-base sm:tracking-[0.35em]">
          <span aria-hidden="true" className="h-1 w-10 bg-brand" />
          Title · Escrow · Settlement
        </p>

        <h1
          id="hero-heading"
          className="mt-5 max-w-3xl font-display text-[2.6rem] leading-[1.02] short:max-sm:text-[2.25rem] font-semibold tracking-tight text-white sm:mt-7 sm:text-7xl lg:text-[5.5rem] short:lg:mt-5 short:lg:text-[4.25rem]"
        >
          Title &amp; escrow for Nigerian property
        </h1>

        <p className="mt-5 max-w-xl text-base leading-relaxed text-paper/90 sm:mt-7 sm:text-xl short:lg:mt-5">
          We verify title, hold funds in escrow and settle transactions, so
          buyers, sellers, developers and landlords can close with confidence.
        </p>

        <div className="mt-7 flex flex-wrap gap-3 short:max-sm:mt-5 sm:mt-10 sm:gap-4 short:lg:mt-7">
          <ButtonLink href={bookingNav.href}>{bookingNav.label}</ButtonLink>
          <ButtonLink href="/services" variant="ghost">
            Explore our services
          </ButtonLink>
        </div>

        <p className="mt-7 max-w-md text-sm text-paper/70 short:max-sm:mt-5 sm:mt-12 lg:mt-14 short:lg:mt-8">
          {company.name} is launching first in Lagos &amp; Abuja.
        </p>
      </div>
    </section>
  );
}
