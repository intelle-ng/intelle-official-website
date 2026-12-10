import type { Metadata } from "next";
import Image from "next/image";
import { Vault } from "lucide-react";
import landlordsImage from "@/assets/images/landlords.jpg";
import bothSidesImage from "@/assets/images/both-sides.jpg";
import cautionImage from "@/assets/images/caution.jpg";
import tenantsImage from "@/assets/images/tenants.jpg";
import rentalHero from "@/assets/images/rental-hero.jpg";
import { CallToAction } from "@/components/cta/CallToAction";
import { RentalAreaCards } from "@/components/rentals/RentalAreaCards";
import {
  RentalAudienceCards,
  type RentalAudience,
} from "@/components/rentals/RentalAudienceCards";
import { PageHero } from "@/components/sections/PageHero";
import { Container } from "@/components/ui/Container";
import { CountUp } from "@/components/ui/CountUp";
import { PillLink } from "@/components/ui/PillLink";
import { SectionPill } from "@/components/ui/SectionPill";
import { bookingNav, contactNav } from "@/content/company";
import { rentals } from "@/content/rentals";

export const metadata: Metadata = {
  title: "Rentals",
  description:
    "Landlord and tenant verification, caution fees held in escrow, and standardized rental agreements across every Nigerian state and the FCT.",
};

const [landlords, tenants, shared] = rentals.groups;

const audiences: readonly RentalAudience[] = [
  {
    label: "Landlords",
    title: "Verified tenants, protected deposits.",
    points: landlords.points,
    image: landlordsImage,
    href: contactNav.href,
    linkLabel: "Ask about services for landlords",
  },
  {
    label: "Tenants",
    title: "Rent with the facts in hand.",
    points: tenants.points,
    image: tenantsImage,
    href: contactNav.href,
    linkLabel: "Ask about services for tenants",
  },
  {
    label: "Both sides",
    title: "One agreement, kept on record.",
    points: shared.points,
    image: bothSidesImage,
    href: contactNav.href,
    linkLabel: "Ask about shared rental services",
  },
];

const headingClass =
  "font-display text-4xl leading-[1.05] font-light tracking-tight sm:text-5xl lg:text-6xl";

export default function RentalsPage() {
  return (
    <>
      <PageHero
        label="Rentals"
        title="Fair, verified renting for landlords and tenants."
        intro={rentals.intro}
        image={rentalHero}
      />

      {/* At a glance */}
      <section
        aria-labelledby="rental-facts-heading"
        className="bg-paper pt-20 pb-14 text-ink sm:pt-28 sm:pb-20"
      >
        <Container>
          <SectionPill>At a glance</SectionPill>
          <div className="mt-7 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between lg:gap-16">
            <h2 id="rental-facts-heading" className={headingClass}>
              Renting you can{" "}
              <span className="text-brand-dark">see and trust.</span>
            </h2>
            <p className="max-w-md text-lg leading-relaxed text-ink/70">
              One standard for every lease, from the first viewing to the
              renewal notice.
            </p>
          </div>

          <dl className="mt-14 grid grid-cols-2 gap-x-6 gap-y-10 sm:mt-20 lg:grid-cols-4 lg:gap-x-10">
            {rentals.facts.map((fact) => (
              <div
                key={fact.label}
                className="flex flex-col-reverse justify-end border-t border-ink/15 pt-7"
              >
                <dt className="mt-3 text-ink/65 sm:text-lg">{fact.label}</dt>
                <dd className="font-display text-4xl font-light tracking-tight sm:text-6xl">
                  <CountUp value={fact.value} />
                </dd>
              </div>
            ))}
          </dl>

          <figure className="relative mt-16 aspect-[4/3.4] overflow-hidden rounded-[1.75rem] sm:mt-24 sm:aspect-16/10 lg:aspect-[1.8/1] sm:rounded-[2.25rem]">
            <Image
              src={cautionImage}
              alt="Abuja's National Mosque and city skyline from the road"
              fill
              placeholder="blur"
              sizes="(min-width: 1280px) 1216px, 100vw"
              className="object-cover object-[center_30%]"
            />
            <figcaption className="absolute inset-x-4 bottom-4 flex items-center gap-3 rounded-full bg-white/85 py-2.5 pr-6 pl-2.5 text-sm text-ink backdrop-blur-md sm:inset-x-auto sm:bottom-6 sm:left-6 sm:text-base">
              <span
                aria-hidden="true"
                className="inline-flex size-9 shrink-0 items-center justify-center rounded-full bg-brand-strong text-white"
              >
                <Vault className="size-4" strokeWidth={2} />
              </span>
              Caution fees held by a neutral party, released only on agreed
              terms.
            </figcaption>
          </figure>
        </Container>
      </section>

      {/* What we cover */}
      <section
        aria-labelledby="rental-areas-heading"
        className="bg-paper px-3 pb-3 text-ink sm:px-4 sm:pb-4"
      >
        <div className="rounded-[1.75rem] bg-mist py-16 sm:rounded-[2.25rem] sm:py-24">
          <Container>
            <SectionPill>What we cover</SectionPill>
            <div className="mt-7 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between lg:gap-16">
              <h2 id="rental-areas-heading" className={headingClass}>
                Where renting gets{" "}
                <span className="text-brand-dark">fairer.</span>
              </h2>
              <PillLink href="/services" variant="light">
                Explore services
              </PillLink>
            </div>
            <div className="mt-12 sm:mt-16">
              <RentalAreaCards areas={rentals.areas} />
            </div>
          </Container>
        </div>
      </section>

      {/* Who it's for */}
      <section
        aria-labelledby="rental-audience-heading"
        className="bg-paper py-20 text-ink sm:py-28"
      >
        <Container>
          <SectionPill>Who it&apos;s for</SectionPill>
          <div className="mt-7 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between lg:gap-16">
            <h2 id="rental-audience-heading" className={headingClass}>
              Support for <span className="text-brand-dark">both sides.</span>
            </h2>
            <PillLink href={contactNav.href} variant="light">
              Ask about rentals
            </PillLink>
          </div>
          <div className="mt-12 sm:mt-16">
            <RentalAudienceCards audiences={audiences} />
          </div>
        </Container>
      </section>

      <CallToAction
        heading="Renting should be fair, documented"
        headingAccent="and protected."
        subtitle="Verified landlords and tenants, caution fees held in escrow, and one standard agreement in every state."
        primary={{ label: "Ask about rental services", href: contactNav.href }}
        secondary={bookingNav}
      />
    </>
  );
}
