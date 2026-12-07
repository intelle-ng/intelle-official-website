import type { Metadata } from "next";
import Image from "next/image";
import skyline from "@/assets/images/hero-lagos-skyline.jpg";
import titleDeed from "@/assets/images/title-deed-keys.jpg";
import { CallToAction } from "@/components/cta/CallToAction";
import { PageHero } from "@/components/sections/PageHero";
import { RoadmapTimeline } from "@/components/sections/RoadmapTimeline";
import { Container } from "@/components/ui/Container";
import { PillarCard } from "@/components/ui/PillarCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import {
  aboutParagraphs,
  company,
  coreGoals,
  regulatory,
  roadmap,
  vision,
} from "@/content/company";

export const metadata: Metadata = {
  title: "About",
  description:
    "Who Intelle Title & Escrow is, where we are going, and how we plan to become the national standard for trusted property transactions in Nigeria.",
};

export default function AboutPage() {
  const [lead, ...rest] = aboutParagraphs;
  // The hero shows the first sentence; the rest of that paragraph opens the section below.
  const sentenceEnd = lead.indexOf(". ") + 1;
  const heroIntro = lead.slice(0, sentenceEnd);
  const bodyParagraphs = [lead.slice(sentenceEnd).trim(), ...rest];

  return (
    <>
      <PageHero
        label="About"
        title="Trusted support for every property transaction."
        intro={heroIntro}
        image={skyline}
        imagePosition="70% center"
      />

      <section aria-label="What we do" className="bg-cloud py-20 text-ink sm:py-28">
        <Container className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <p className="font-display text-2xl leading-snug font-bold text-brand-dark sm:text-3xl">
            Clarity, confidence, and security for everyone involved.
          </p>
          <div className="space-y-6 text-lg leading-relaxed text-ink/85">
            {bodyParagraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </Container>
      </section>

      <section aria-labelledby="vision-heading" className="py-24 sm:py-32">
        <Container className="grid items-center gap-14 lg:grid-cols-[1.1fr_1fr]">
          <div>
            <SectionHeading id="vision-heading" title="Vision" eyebrow="Where we are going" />
            <ol className="mt-10">
              {vision.map((item, index) => (
                <li
                  key={item}
                  className="flex items-baseline gap-6 border-b border-line py-6 text-xl text-paper sm:text-2xl"
                >
                  <span aria-hidden="true" className="w-12 shrink-0 font-display text-3xl font-bold text-brand">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  {item}
                </li>
              ))}
            </ol>
          </div>
          <figure>
            <Image
              src={titleDeed}
              alt="House keys resting on a property title deed"
              placeholder="blur"
              sizes="(min-width: 1024px) 45vw, 100vw"
              className="w-full object-cover"
            />
            <span aria-hidden="true" className="mt-3 block h-3 w-full bg-brand" />
          </figure>
        </Container>
      </section>

      <section aria-labelledby="goals-heading" className="border-t border-line bg-ink-soft py-24 sm:py-32">
        <Container>
          <SectionHeading id="goals-heading" title="Core goals" eyebrow="Three pillars of the business" />
          <div className="mt-14 grid gap-6 lg:grid-cols-3">
            {coreGoals.map((goal) => (
              <PillarCard key={goal.title} {...goal} />
            ))}
          </div>
          <p className="mt-10 font-display text-xl text-brand italic">{company.motto}</p>
        </Container>
      </section>

      <section aria-labelledby="regulatory-heading" className="py-24 sm:py-32">
        <Container>
          <SectionHeading
            id="regulatory-heading"
            title="Regulatory positioning"
            eyebrow="Compliant by design, ahead of the curve"
          />
          <div className="mt-14 grid gap-6 lg:grid-cols-3">
            {regulatory.pillars.map((pillar) => (
              <PillarCard key={pillar.title} {...pillar} />
            ))}
          </div>
          <p className="mt-10 font-display text-xl text-brand italic">{regulatory.closing}</p>
        </Container>
      </section>

      <section
        id="roadmap"
        aria-labelledby="roadmap-heading"
        className="scroll-mt-28 border-t border-line bg-ink-soft py-24 sm:py-32"
      >
        <Container>
          <SectionHeading id="roadmap-heading" title="Growth roadmap" eyebrow={roadmap.headline} />
          <div className="mt-12">
            <RoadmapTimeline />
          </div>
        </Container>
      </section>

      <CallToAction />
    </>
  );
}
