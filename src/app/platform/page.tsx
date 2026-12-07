import type { Metadata } from "next";
import Image from "next/image";
import networkMap from "@/assets/images/nigeria-property-network.jpg";
import { CallToAction } from "@/components/cta/CallToAction";
import { PageHero } from "@/components/sections/PageHero";
import { Container } from "@/components/ui/Container";
import { bookingNav, contactNav } from "@/content/company";
import { PillarCard } from "@/components/ui/PillarCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { database, platform } from "@/content/platform";

export const metadata: Metadata = {
  title: "Technology Platform",
  description:
    "The Intelle property database, escrow management system and client portal: three systems running on one auditable record of truth.",
};

export default function PlatformPage() {
  return (
    <>
      <PageHero
        label="Platform"
        title={`${platform.headline}.`}
        intro="Every service we offer runs on shared, auditable data, so buyers, sellers, developers and partners all see the same record."
        image={networkMap}
        imageClassName="hue-rotate-[228deg]"
      />

      <section aria-label="Platform systems" className="py-24 sm:py-32">
        <Container>
          <div className="grid gap-6 lg:grid-cols-3">
            {platform.systems.map((system) => (
              <PillarCard key={system.title} {...system} />
            ))}
          </div>
          <p className="mt-10 font-display text-xl text-brand italic">{platform.closing}</p>
        </Container>
      </section>

      <section
        aria-labelledby="database-heading"
        className="border-t border-line bg-ink-soft py-24 sm:py-32"
      >
        <Container className="grid items-center gap-14 lg:grid-cols-[1.1fr_1fr]">
          <div>
            <SectionHeading
              id="database-heading"
              title="A centralized property database"
              eyebrow={database.headline}
              intro="Each verified transaction adds to a national record of ownership, so every new search starts from more trusted information than the last."
            />
            <dl className="mt-10 grid gap-6 sm:grid-cols-2">
              {database.features.map((feature) => (
                <div key={feature.title} className="border-l-[6px] border-brand pl-6">
                  <dt className="font-display text-xl font-bold text-brand">{feature.title}</dt>
                  <dd className="mt-1 text-paper/85">{feature.detail}</dd>
                </div>
              ))}
            </dl>
          </div>
          <figure>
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

      <CallToAction
        heading="Partner with us on Nigeria's"
        headingAccent="record of property truth."
        primary={{ label: "Ask about database access", href: contactNav.href }}
        secondary={bookingNav}
      />
    </>
  );
}
