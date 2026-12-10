import type { Metadata } from "next";
import Image from "next/image";
import { Check, ShieldCheck } from "lucide-react";
import consultHero from "@/assets/images/consult-hero.jpg";
import databaseImage from "@/assets/images/database.jpg";
import escrowImage from "@/assets/images/escrow.jpg";
import partnersHero from "@/assets/images/partners-hero.jpg";
import rentalHero from "@/assets/images/rental-hero.jpg";
import transactionTeam from "@/assets/images/trans.jpg";
import { CallToAction } from "@/components/cta/CallToAction";
import { PageHero } from "@/components/sections/PageHero";
import { Container } from "@/components/ui/Container";
import { ContourLines } from "@/components/ui/ContourLines";
import { PillLink } from "@/components/ui/PillLink";
import { SectionPill } from "@/components/ui/SectionPill";
import {
  TextImageCards,
  type TextImageCard,
} from "@/components/ui/TextImageCards";
import { bookingNav, contactNav } from "@/content/company";
import { partners } from "@/content/partners";

export const metadata: Metadata = {
  title: "Strategic Partnerships",
  description:
    "How Intelle works with real estate attorneys, banks, property developers, surveyors and engineers to deliver trusted property transactions.",
};

const cardExtras: readonly Pick<
  TextImageCard,
  "tag" | "image" | "imagePosition"
>[] = [
  { tag: "Legal", image: consultHero, imagePosition: "30% center" },
  { tag: "Banking", image: escrowImage },
  { tag: "Development", image: rentalHero },
  { tag: "On site", image: databaseImage },
];

const cards: readonly TextImageCard[] = partners.types.map((type, index) => ({
  ...cardExtras[index % cardExtras.length],
  title: type.title,
  tagline: type.tagline,
  body: type.roles.join(" · "),
  href: contactNav.href,
  linkLabel: "Partner with us",
  linkContext: `as one of our ${type.title}`,
}));

const headingClass =
  "font-display text-4xl leading-[1.05] font-light tracking-tight sm:text-5xl lg:text-6xl";

export default function PartnersPage() {
  return (
    <>
      <PageHero
        label="Partners"
        title={`${partners.headline}.`}
        intro={partners.intro}
        image={partnersHero}
        imagePosition="35% 25%"
      />

      {/* Why partner with us */}
      <section
        aria-labelledby="why-heading"
        className="bg-paper py-20 text-ink sm:py-28"
      >
        <Container className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <div>
            <SectionPill>Why partner with us</SectionPill>
            <h2 id="why-heading" className={`mt-7 ${headingClass}`}>
              One standard.{" "}
              <span className="text-brand-dark">Every specialist.</span>
            </h2>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink/70">
              We bring attorneys, banks, developers and surveyors onto one
              shared record, so each transaction moves with the right checks, by
              the right people, at the right time.
            </p>
            <div className="mt-10">
              <PillLink href={contactNav.href} variant="dark">
                Become a partner
              </PillLink>
            </div>
          </div>
          <div className="relative aspect-4/3 overflow-hidden rounded-[1.75rem] sm:rounded-[2.25rem] lg:aspect-[4/3.4]">
            <Image
              src={transactionTeam}
              alt="A team reviewing a property transaction together around a laptop"
              fill
              placeholder="blur"
              sizes="(min-width: 1024px) 45vw, 100vw"
              className="object-cover object-[center_35%]"
            />
          </div>
        </Container>
      </section>

      {/* What we do together */}
      <section
        aria-labelledby="together-heading"
        className="bg-paper px-3 text-ink sm:px-4"
      >
        <div className="rounded-[1.75rem] bg-mist py-16 sm:rounded-[2.25rem] sm:py-24">
          <Container className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-20">
            <div>
              <SectionPill>Working together</SectionPill>
              <h2 id="together-heading" className={`mt-7 ${headingClass}`}>
                What we do <span className="text-brand-dark">together.</span>
              </h2>
              <p className="mt-6 max-w-md text-lg leading-relaxed text-ink/70">
                Each partner handles the work they do best, with Intelle as the
                neutral party keeping every step on record.
              </p>
            </div>
            <ul className="divide-y divide-ink/10 border-b border-ink/10">
              {partners.together.map((item) => (
                <li
                  key={item}
                  className="group flex items-center gap-5 py-5 text-xl text-ink sm:text-2xl"
                >
                  <span
                    aria-hidden="true"
                    className="inline-flex size-10 shrink-0 items-center justify-center rounded-full rounded-bl-md bg-brand/10 text-brand-dark transition-colors duration-300 group-hover:bg-ink group-hover:text-brand"
                  >
                    <Check className="size-4" strokeWidth={2.5} />
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </Container>
        </div>
      </section>

      {/* How it works */}
      <section
        aria-labelledby="steps-heading"
        className="bg-paper px-3 pt-3 sm:px-4 sm:pt-4"
      >
        <div className="relative isolate overflow-hidden rounded-[1.75rem] bg-surface py-16 text-white sm:rounded-[2.25rem] sm:py-24">
          <ContourLines />
          <Container>
            <p className="inline-flex items-center gap-2.5 rounded-full border border-white/20 bg-white/5 py-1.5 pr-5 pl-1.5 text-xs font-bold tracking-[0.2em] uppercase sm:text-sm">
              <span className="inline-flex size-7 items-center justify-center rounded-full bg-brand-strong">
                <ShieldCheck
                  aria-hidden="true"
                  className="size-3.5"
                  strokeWidth={2.2}
                />
              </span>
              How it works
            </p>
            <h2 id="steps-heading" className={`mt-7 ${headingClass}`}>
              Becoming a partner.
            </h2>
            <ol className="mt-14 grid gap-10 sm:grid-cols-2 sm:mt-20 lg:grid-cols-4 lg:gap-8">
              {partners.steps.map((step, index) => (
                <li key={step.title} className="relative pt-8">
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 top-0 h-px bg-white/15"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute top-0 left-0 h-0.5 bg-brand"
                    style={{
                      width: `${((index + 1) / partners.steps.length) * 100}%`,
                    }}
                  />
                  <span
                    aria-hidden="true"
                    className="inline-flex size-11 items-center justify-center rounded-full rounded-bl-md bg-brand-strong"
                  >
                    <ShieldCheck className="size-5" strokeWidth={2} />
                  </span>
                  <h3 className="mt-6 font-display text-3xl font-medium tracking-tight">
                    {step.title}
                  </h3>
                  <p className="mt-3 text-lg leading-relaxed text-paper/70">
                    {step.detail}
                  </p>
                </li>
              ))}
            </ol>
          </Container>
        </div>
      </section>

      {/* Partner network */}
      <section
        aria-labelledby="network-heading"
        className="bg-paper py-20 text-ink sm:py-28"
      >
        <Container>
          <SectionPill>Our network</SectionPill>
          <div className="mt-7 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between lg:gap-16">
            <h2 id="network-heading" className={headingClass}>
              Who we <span className="text-brand-dark">work with.</span>
            </h2>
            <PillLink href={contactNav.href} variant="light">
              Become a partner
            </PillLink>
          </div>
          <div className="mt-12 sm:mt-16">
            <TextImageCards cards={cards} />
          </div>
        </Container>
      </section>

      <CallToAction
        heading="Attorney, bank, developer or surveyor?"
        headingAccent="Let's build the standard together."
        primary={{ label: "Become a partner", href: contactNav.href }}
        secondary={bookingNav}
      />
    </>
  );
}
