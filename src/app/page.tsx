import escrowImage from "@/assets/images/escrow.jpg";
import landlordsImage from "@/assets/images/landlords.jpg";
import settlementImage from "@/assets/images/settlement.jpg";
import titleDeed from "@/assets/images/title-deed-keys.jpg";
import { CallToAction } from "@/components/cta/CallToAction";
import { DisciplinesCarousel } from "@/components/home/DisciplinesCarousel";
import { HomeAbout } from "@/components/home/HomeAbout";
import { HomeEscrow } from "@/components/home/HomeEscrow";
import { HomeFaq } from "@/components/home/HomeFaq";
import { HomeHero } from "@/components/home/HomeHero";
import { HomeIntro } from "@/components/home/HomeIntro";
import { HomeRoadmap } from "@/components/home/HomeRoadmap";
import { Container } from "@/components/ui/Container";
import { PillLink } from "@/components/ui/PillLink";
import { SectionPill } from "@/components/ui/SectionPill";
import {
  TextImageCards,
  type TextImageCard,
} from "@/components/ui/TextImageCards";
import { serviceLines, type ServiceLine } from "@/content/services";

const serviceExtras: Record<
  ServiceLine["id"],
  Pick<TextImageCard, "tag" | "image" | "imagePosition">
> = {
  escrow: { tag: "Escrow", image: escrowImage },
  title: { tag: "Title", image: titleDeed },
  settlement: { tag: "Settlement", image: settlementImage },
};

const solutionCards: readonly TextImageCard[] = [
  ...serviceLines.map((line) => ({
    ...serviceExtras[line.id],
    title: line.title,
    tagline: line.tagline,
    body: line.summary,
    href: `/services#${line.id}`,
    linkLabel: "Explore service",
    linkContext: line.title,
  })),
  {
    tag: "Rentals",
    title: "Rental Services",
    tagline: "Fair, verified renting.",
    body: "Verified landlords and tenants, caution fees held in escrow, and one standard agreement in every state.",
    image: landlordsImage,
    href: "/rentals",
    linkLabel: "Explore rentals",
    linkContext: "Rental Services",
  },
];

export default function HomePage() {
  return (
    <>
      {/* Hero + strip together fill exactly one screen height. */}
      <div className="flex min-h-svh flex-col">
        <HomeHero />
        <DisciplinesCarousel />
      </div>

      <HomeIntro />
      <HomeAbout />
      <HomeRoadmap />

      {/* Services */}
      <section
        aria-labelledby="services-heading"
        className="bg-paper py-20 text-ink sm:py-28"
      >
        <Container>
          <SectionPill>Our services</SectionPill>
          <div className="mt-7 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between lg:gap-16">
            <h2
              id="services-heading"
              className="scroll-mt-32 font-display text-4xl leading-[1.05] font-light tracking-tight sm:text-5xl lg:text-6xl"
            >
              Everything a safe deal{" "}
              <span className="text-brand-dark">needs.</span>
            </h2>
            <div className="flex flex-col items-start gap-6 lg:max-w-md">
              <p className="text-lg leading-relaxed text-ink/70">
                Title, escrow and settlement work as one protected transaction,
                with rentals held to the same standard.
              </p>
              <PillLink href="/services" variant="light">
                All services
              </PillLink>
            </div>
          </div>
          <div className="mt-12 sm:mt-16">
            <TextImageCards cards={solutionCards} />
          </div>
        </Container>
      </section>

      <HomeEscrow />
      <HomeFaq />
      <CallToAction />
    </>
  );
}
