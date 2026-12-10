import type { Metadata } from "next";
import Image from "next/image";
import { ShieldCheck } from "lucide-react";
import bothSides from "@/assets/images/both-sides.jpg";
import aboutHero from "@/assets/images/about-hero.jpg";
import landlords from "@/assets/images/landlords.jpg";
import { PillarCards } from "@/components/about/PillarCards";
import { CallToAction } from "@/components/cta/CallToAction";
import { PageHero } from "@/components/sections/PageHero";
import { Container } from "@/components/ui/Container";
import { ContourLines } from "@/components/ui/ContourLines";
import { PillLink } from "@/components/ui/PillLink";
import { SectionPill } from "@/components/ui/SectionPill";
import {
  aboutParagraphs,
  approach,
  bookingNav,
  company,
  coreGoals,
  regulatory,
  vision,
} from "@/content/company";

export const metadata: Metadata = {
  title: "About",
  description:
    "Who Intelle Title & Escrow is, where we are going, and how we plan to become the national standard for trusted property transactions in Nigeria.",
};

const headingClass =
  "font-display text-4xl leading-[1.05] font-light tracking-tight sm:text-5xl lg:text-6xl";

/** Leaf-shaped photos: two opposite corners rounded fully. */
const storyPhotos = [
  {
    image: landlords,
    alt: "Keys being handed over to a new owner",
    className: "rounded-tl-[5rem] rounded-br-[5rem] sm:mt-0",
  },
  {
    image: bothSides,
    alt: "An agreement being signed",
    className: "mt-16 rounded-tr-[5rem] rounded-bl-[5rem]",
  },
] as const;

/** Small pill for dark panels. */
function DarkPill({ children }: { children: string }) {
  return (
    <p className="inline-flex w-fit items-center gap-2.5 rounded-full border border-white/20 bg-white/5 py-1.5 pr-5 pl-1.5 text-xs font-bold tracking-[0.2em] uppercase sm:text-sm">
      <span className="inline-flex size-7 items-center justify-center rounded-full bg-brand-strong">
        <ShieldCheck
          aria-hidden="true"
          className="size-3.5"
          strokeWidth={2.2}
        />
      </span>
      {children}
    </p>
  );
}

export default function AboutPage() {
  const [lead, ...rest] = aboutParagraphs;
  // The hero shows the first sentence; the rest of that paragraph opens the story.
  const sentenceEnd = lead.indexOf(". ") + 1;
  const heroIntro = lead.slice(0, sentenceEnd);
  const storyParagraphs = [lead.slice(sentenceEnd).trim(), ...rest];

  return (
    <>
      <PageHero
        label="About Intelle"
        title="Trusted support for every property transaction."
        intro={heroIntro}
        image={aboutHero}
        imagePosition="center 55%"
      />

      {/* Our story */}
      <section
        aria-labelledby="story-heading"
        className="bg-paper py-20 text-ink sm:py-28"
      >
        <Container className="grid grid-cols-1 gap-14 lg:grid-cols-2 lg:gap-20">
          <div>
            <SectionPill>Our story</SectionPill>
            <h2 id="story-heading" className={`mt-7 ${headingClass}`}>
              Built on a simple idea:{" "}
              <span className="text-brand-dark">
                every property deal should be verifiable.
              </span>
            </h2>
            <div className="mt-12 grid grid-cols-2 gap-5 sm:gap-8">
              {storyPhotos.map((photo) => (
                <div
                  key={photo.image.src}
                  className={`relative aspect-[4/5] overflow-hidden ${photo.className}`}
                >
                  <Image
                    src={photo.image}
                    alt={photo.alt}
                    fill
                    placeholder="blur"
                    sizes="(min-width: 1024px) 22vw, 45vw"
                    className="object-cover"
                  />
                </div>
              ))}
            </div>
          </div>

          <div className="lg:pt-24">
            <p className="font-display text-2xl leading-snug tracking-tight sm:text-3xl">
              Buying, selling, building or renting property can feel uncertain.
              Intelle makes it dependable.
            </p>
            <div className="mt-8 space-y-5 text-lg leading-relaxed text-ink/65">
              {storyParagraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
            <p className="mt-10 flex items-center gap-4 border-t border-ink/10 pt-8 text-xl text-ink">
              <span
                aria-hidden="true"
                className="inline-flex size-11 shrink-0 items-center justify-center rounded-full rounded-bl-md bg-brand/10 text-brand-dark"
              >
                <ShieldCheck className="size-5" strokeWidth={1.75} />
              </span>
              One record of truth, one standard.
            </p>
          </div>
        </Container>
      </section>

      {/* Mission and vision */}
      <section
        aria-label="Mission and vision"
        className="bg-paper pb-20 sm:pb-28"
      >
        <Container className="grid gap-5 lg:grid-cols-2">
          <div className="group relative isolate flex min-h-96 flex-col justify-between overflow-hidden rounded-[1.75rem] bg-mist p-8 text-ink transition-colors duration-500 hover:bg-surface hover:text-white sm:min-h-[30rem] sm:rounded-[2.25rem] sm:p-12">
            <ShieldCheck
              aria-hidden="true"
              className="absolute -top-6 -right-6 -z-10 size-64 text-ink/10 transition-colors duration-500 group-hover:text-brand/30"
              strokeWidth={0.75}
            />
            <SectionPill>Mission</SectionPill>
            <p className="mt-16 font-display text-3xl leading-tight font-light tracking-tight sm:text-5xl">
              {company.promise}
            </p>
          </div>
          <div className="group relative isolate flex min-h-96 flex-col justify-between overflow-hidden rounded-[1.75rem] bg-mist p-8 text-ink transition-colors duration-500 hover:bg-surface hover:text-white sm:min-h-[30rem] sm:rounded-[2.25rem] sm:p-12">
            <span
              aria-hidden="true"
              className="absolute -top-16 -right-16 -z-10 size-72 rounded-full border-2 border-dashed border-ink/15 transition-colors duration-500 group-hover:border-white/20"
            />
            <span
              aria-hidden="true"
              className="absolute top-10 right-10 -z-10 size-24 rounded-full border border-ink/20 transition-colors duration-500 group-hover:border-white/30"
            />
            <SectionPill>Vision</SectionPill>
            <p className="mt-16 font-display text-3xl leading-tight font-light tracking-tight sm:text-5xl">
              {company.tagline}.
            </p>
          </div>
        </Container>
      </section>

      {/* Our approach */}
      <section
        aria-labelledby="approach-heading"
        className="bg-paper px-3 sm:px-4"
      >
        <div className="relative isolate overflow-hidden rounded-[1.75rem] bg-surface py-16 text-white sm:rounded-[2.25rem] sm:py-24">
          <ContourLines />
          <Container>
            <DarkPill>Our approach</DarkPill>
            <div className="mt-7 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between lg:gap-16">
              <h2 id="approach-heading" className={headingClass}>
                Verify → Protect →{" "}
                <span className="block text-brand">Settle → Record.</span>
              </h2>
              <p className="max-w-md text-lg leading-relaxed text-paper/70">
                The same four steps for every transaction, from the first title
                search to the final signed document.
              </p>
            </div>
            <ol className="mt-14 grid gap-10 sm:mt-20 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
              {approach.map((step, index) => (
                <li key={step.title} className="relative pt-8">
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 top-0 h-px bg-white/15"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute top-0 left-0 h-0.5 bg-brand"
                    style={{
                      width: `${((index + 1) / approach.length) * 100}%`,
                    }}
                  />
                  <h3 className="font-display text-3xl font-medium tracking-tight">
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

      {/* Where we're going */}
      <section
        aria-labelledby="vision-heading"
        className="bg-paper py-20 text-ink sm:py-28"
      >
        <Container>
          <SectionPill>Where we&apos;re going</SectionPill>
          <div className="mt-7 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between lg:gap-16">
            <h2 id="vision-heading" className={headingClass}>
              One company.{" "}
              <span className="text-brand-dark">One national standard.</span>
            </h2>
            <div className="flex flex-col items-start gap-6 lg:max-w-md">
              <p className="text-lg leading-relaxed text-ink/70">
                {company.motto}
              </p>
              <PillLink href={bookingNav.href} variant="light">
                {bookingNav.label}
              </PillLink>
            </div>
          </div>
          <ul className="mt-14 grid gap-x-10 gap-y-8 sm:mt-20 sm:grid-cols-2 lg:grid-cols-4">
            {vision.map((item) => (
              <li
                key={item}
                className="border-t border-ink/15 pt-7 font-display text-2xl leading-snug font-light tracking-tight sm:text-3xl"
              >
                {item}
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* Core goals and regulatory positioning */}
      <section
        aria-label="Core goals and regulatory positioning"
        className="bg-paper px-3 text-ink sm:px-4"
      >
        <div className="rounded-[1.75rem] bg-mist py-16 sm:rounded-[2.25rem] sm:py-24">
          <Container>
            <SectionPill>Core goals</SectionPill>
            <h2 className={`mt-7 ${headingClass}`}>
              Three pillars{" "}
              <span className="text-brand-dark">of the business.</span>
            </h2>
            <div className="mt-12 sm:mt-16">
              <PillarCards pillars={coreGoals} />
            </div>

            <div className="mt-20 sm:mt-28">
              <SectionPill>Regulatory positioning</SectionPill>
              <div className="mt-7 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between lg:gap-16">
                <h2 className={headingClass}>
                  Compliant by design.{" "}
                  <span className="text-brand-dark">Ahead of the curve.</span>
                </h2>
                <p className="max-w-md text-lg leading-relaxed text-ink/70">
                  {regulatory.closing}
                </p>
              </div>
              <div className="mt-12 sm:mt-16">
                <PillarCards pillars={regulatory.pillars} />
              </div>
            </div>
          </Container>
        </div>
      </section>

      <CallToAction />
    </>
  );
}
