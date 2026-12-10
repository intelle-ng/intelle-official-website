import type { Metadata } from "next";
import databaseImage from "@/assets/images/database.jpg";
import managementImage from "@/assets/images/management.jpg";
import portalImage from "@/assets/images/portal.jpg";
import platformHero from "@/assets/images/platform-hero.jpg";
import { CallToAction } from "@/components/cta/CallToAction";
import { DatabaseCards } from "@/components/platform/DatabaseCards";
import {
  SystemCards,
  type SystemCard,
} from "@/components/platform/SystemCards";
import { PageHero } from "@/components/sections/PageHero";
import { Container } from "@/components/ui/Container";
import { PillLink } from "@/components/ui/PillLink";
import { SectionPill } from "@/components/ui/SectionPill";
import { bookingNav, contactNav } from "@/content/company";
import { database, platform } from "@/content/platform";

export const metadata: Metadata = {
  title: "Technology Platform",
  description:
    "The Intelle property database, escrow management system and client portal: three systems running on one auditable record of truth.",
};

const systemImages = [
  { image: databaseImage },
  { image: managementImage },
  { image: portalImage },
] as const;

const systems: readonly SystemCard[] = platform.systems.map(
  (system, index) => ({
    ...system,
    ...systemImages[index % systemImages.length],
    href: contactNav.href,
  }),
);

const headingClass =
  "font-display text-4xl leading-[1.05] font-light tracking-tight sm:text-5xl lg:text-6xl";

export default function PlatformPage() {
  return (
    <>
      <PageHero
        label="Platform"
        title={`${platform.headline}.`}
        intro="Every service we offer runs on shared, auditable data, so buyers, sellers, developers and partners all see the same record."
        image={platformHero}
        imagePosition="35% 40%"
      />

      {/* The three systems */}
      <section
        aria-labelledby="systems-heading"
        className="bg-paper py-20 text-ink sm:py-28"
      >
        <Container>
          <SectionPill>Our systems</SectionPill>
          <div className="mt-7 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between lg:gap-16">
            <h2 id="systems-heading" className={headingClass}>
              Three systems.{" "}
              <span className="text-brand-dark">One record of truth.</span>
            </h2>
            <p className="max-w-md text-lg leading-relaxed text-ink/70">
              {platform.closing}
            </p>
          </div>
          <div className="mt-12 sm:mt-16">
            <SystemCards systems={systems} />
          </div>
        </Container>
      </section>

      {/* The database */}
      <section
        aria-labelledby="database-heading"
        className="bg-paper px-3 pb-3 text-ink sm:px-4 sm:pb-4"
      >
        <div className="rounded-[1.75rem] bg-mist py-16 sm:rounded-[2.25rem] sm:py-24">
          <Container>
            <SectionPill>{database.headline}</SectionPill>
            <div className="mt-7 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between lg:gap-16">
              <h2 id="database-heading" className={headingClass}>
                A record that grows{" "}
                <span className="text-brand-dark">with every deal.</span>
              </h2>
              <PillLink href={contactNav.href} variant="light">
                Ask about database access
              </PillLink>
            </div>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ink/70">
              Each verified transaction adds to a national record of ownership,
              so every new search starts from more trusted information than the
              last.
            </p>
            <div className="mt-12 sm:mt-16">
              <DatabaseCards features={database.features} />
            </div>
          </Container>
        </div>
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
