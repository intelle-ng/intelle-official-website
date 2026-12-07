import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import networkMap from "@/assets/images/nigeria-property-network.jpg";
import titleDeed from "@/assets/images/title-deed-keys.jpg";
import { DisciplinesCarousel } from "@/components/home/DisciplinesCarousel";
import { HomeHero } from "@/components/home/HomeHero";
import { CallToAction } from "@/components/cta/CallToAction";
import { EscrowProcess } from "@/components/sections/EscrowProcess";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Container } from "@/components/ui/Container";
import { IconBadge } from "@/components/ui/Icon";
import { PillarCard } from "@/components/ui/PillarCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { roadmap } from "@/content/company";
import { database } from "@/content/platform";
import { audiences, serviceLines } from "@/content/services";

export default function HomePage() {
  return (
    <>
      {/* Hero + strip together fill exactly one screen height. */}
      <div className="flex min-h-svh flex-col">
        <HomeHero />
        <DisciplinesCarousel />
      </div>

      <section aria-labelledby="services-heading" className="py-24 sm:py-32">
        <Container>
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <SectionHeading
              id="services-heading"
              title="Three service lines, one trusted process"
              eyebrow="What we do"
            />
            <ButtonLink href="/services" variant="ghost">
              All services &amp; fees
            </ButtonLink>
          </div>
          <div className="mt-14 grid gap-6 lg:grid-cols-3">
            {serviceLines.map((line) => (
              <PillarCard
                key={line.id}
                title={line.title}
                icon={line.icon}
                points={line.points}
              >
                {line.summary}
              </PillarCard>
            ))}
          </div>
        </Container>
      </section>

      <section aria-labelledby="process-heading" className="bg-cloud py-24 text-ink sm:py-32">
        <Container>
          <SectionHeading
            id="process-heading"
            tone="light"
            title="How escrow protects your money"
            eyebrow="Milestone-based releases"
            intro="Off-plan buyers should never have to pay for progress they cannot see. With Intelle, funds move only when work is independently certified."
          />
          <div className="mt-14">
            <EscrowProcess tone="light" />
          </div>
        </Container>
      </section>

      <section aria-labelledby="audience-heading" className="py-24 sm:py-32">
        <Container className="grid items-center gap-14 lg:grid-cols-[1fr_1.1fr]">
          <figure className="relative">
            <Image
              src={titleDeed}
              alt="House keys resting on a property title deed"
              placeholder="blur"
              sizes="(min-width: 1024px) 45vw, 100vw"
              className="aspect-[4/3.6] w-full object-cover"
            />
            <span aria-hidden="true" className="absolute -bottom-3 left-0 h-3 w-full bg-brand" />
            <figcaption className="absolute -right-3 bottom-10 max-w-60 border border-line bg-ink/95 p-5 font-display text-lg leading-snug text-white shadow-2xl sm:-right-8">
              Rentals, new developments and home sales.
            </figcaption>
          </figure>

          <div>
            <SectionHeading
              id="audience-heading"
              title="Built for everyone at the table"
              eyebrow="Who we serve"
            />
            <ul className="mt-10 grid gap-5 sm:grid-cols-2">
              {audiences.map((audience) => (
                <li key={audience.title} className="border-t border-line pt-5">
                  <IconBadge name={audience.icon} className="size-11 [&>svg]:size-5" />
                  <h3 className="mt-4 font-display text-xl font-bold text-brand">
                    {audience.title}
                  </h3>
                  <p className="mt-2 leading-relaxed text-paper/80">{audience.detail}</p>
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      <section
        aria-labelledby="database-heading"
        className="border-y border-line bg-ink-soft py-24 sm:py-32"
      >
        <Container className="grid items-center gap-14 lg:grid-cols-[1.1fr_1fr]">
          <div>
            <SectionHeading
              id="database-heading"
              title="A centralized property database"
              eyebrow={database.headline}
            />
            <dl className="mt-10 space-y-6">
              {database.features.map((feature) => (
                <div key={feature.title} className="border-l-[6px] border-brand pl-6">
                  <dt className="font-display text-xl font-bold text-brand">{feature.title}</dt>
                  <dd className="mt-1 text-paper/85">{feature.detail}</dd>
                </div>
              ))}
            </dl>
            <Link
              href="/platform"
              className="group mt-10 inline-flex items-center gap-2 font-bold text-brand hover:text-white"
            >
              See the technology platform
              <ArrowRight
                aria-hidden="true"
                className="size-4 transition-transform group-hover:translate-x-1"
              />
            </Link>
          </div>
          <figure className="relative">
            <Image
              src={networkMap}
              alt="Map of Nigeria drawn as a glowing network of connected property records"
              placeholder="blur"
              sizes="(min-width: 1024px) 45vw, 100vw"
              className="w-full object-cover hue-rotate-[228deg]"
            />
            <span aria-hidden="true" className="mt-3 block h-3 w-full bg-brand" />
          </figure>
        </Container>
      </section>

      <section aria-labelledby="roadmap-heading" className="py-24 sm:py-32">
        <Container>
          <SectionHeading
            id="roadmap-heading"
            title="Growth roadmap"
            eyebrow={roadmap.headline}
          />
          <ol className="mt-14 grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
            {roadmap.phases.map((phase) => (
              <li key={phase.phase} className="bg-ink p-7">
                <p className="text-sm font-bold tracking-[0.2em] text-muted uppercase">
                  Phase {phase.phase}
                </p>
                <h3 className="mt-3 font-display text-3xl font-bold text-brand">{phase.title}</h3>
                <p className="mt-3 text-paper/80">{phase.points.slice(0, 3).join(" · ")}</p>
              </li>
            ))}
          </ol>
          <div className="mt-10">
            <ButtonLink href="/about#roadmap" variant="ghost">
              Read the full roadmap
            </ButtonLink>
          </div>
        </Container>
      </section>

      <CallToAction />
    </>
  );
}
