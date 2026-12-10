import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";
import consultHero from "@/assets/images/consult-hero.jpg";
import networkMap from "@/assets/images/nigeria-property-network.jpg";
import titleDeed from "@/assets/images/title-deed-keys.jpg";
import { Container } from "@/components/ui/Container";
import { CountUp } from "@/components/ui/CountUp";
import { SectionPill } from "@/components/ui/SectionPill";
import { company } from "@/content/company";

type Fact = {
  value: string;
  label: string;
  image: StaticImageData;
  imageClassName?: string;
  isDark?: boolean;
};

const facts: readonly Fact[] = [
  {
    value: "36 + FCT",
    label: "States on the roadmap, every one under one standard.",
    image: networkMap,
    imageClassName: "hue-rotate-[228deg]",
  },
  {
    value: "3",
    label: "Service lines: title, escrow and settlement, under one roof.",
    image: titleDeed,
    isDark: true,
  },
];

/** Photo beside the company promise, with two figure cards underneath. */
export function HomeIntro() {
  return (
    <section
      aria-labelledby="intro-heading"
      className="bg-paper py-20 text-ink sm:py-28"
    >
      <Container className="grid grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-16">
        <figure className="relative min-h-96 overflow-hidden rounded-[1.75rem] sm:min-h-[30rem] sm:rounded-[2.25rem]">
          <Image
            src={consultHero}
            alt="An Intelle specialist talking a client through a property transaction"
            fill
            placeholder="blur"
            sizes="(min-width: 1024px) 45vw, 100vw"
            className="object-cover object-[30%_center]"
          />
          <figcaption className="absolute bottom-4 left-4 inline-flex items-center gap-2 rounded-full bg-white/85 px-4 py-2 text-sm text-ink backdrop-blur-md sm:bottom-6 sm:left-6">
            <MapPin aria-hidden="true" className="size-4 text-brand-dark" />
            Launching in Lagos &amp; Abuja
          </figcaption>
        </figure>

        <div className="flex flex-col">
          <SectionPill>Our promise</SectionPill>
          <h2
            id="intro-heading"
            className="mt-7 font-display text-4xl leading-[1.05] font-light tracking-tight sm:text-5xl"
          >
            Property deals that are{" "}
            <span className="text-brand-dark">verifiable</span> from start to
            finish.
          </h2>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink/70">
            {company.promise} We verify title, hold funds and documents as a
            neutral party, and settle every transaction on the record.
          </p>
          <Link
            href="/about"
            className="group mt-6 inline-flex w-fit items-center gap-2 border-b border-ink/20 pb-1.5 font-medium text-ink transition-colors hover:border-ink"
          >
            Discover our approach
            <ArrowRight
              aria-hidden="true"
              className="size-4 transition-transform group-hover:translate-x-1"
            />
          </Link>

          <ul className="mt-10 grid flex-1 gap-4 sm:grid-cols-2">
            {facts.map((fact) => (
              <li
                key={fact.value}
                className={`flex min-h-56 flex-col justify-between rounded-[1.5rem] p-6 sm:rounded-[1.75rem] ${
                  fact.isDark ? "bg-surface text-white" : "bg-mist text-ink"
                }`}
              >
                <p
                  className={`order-last mt-8 leading-relaxed ${fact.isDark ? "text-paper/75" : "text-ink/65"}`}
                >
                  {fact.label}
                </p>
                <div className="flex items-start justify-between gap-4">
                  <p
                    className={`font-display text-4xl font-light tracking-tight whitespace-nowrap 2xl:text-5xl ${fact.isDark ? "text-brand" : ""}`}
                  >
                    <CountUp value={fact.value} />
                  </p>
                  <span className="relative size-14 shrink-0 overflow-hidden rounded-full">
                    <Image
                      src={fact.image}
                      alt=""
                      fill
                      sizes="56px"
                      className={`object-cover ${fact.imageClassName ?? ""}`}
                    />
                  </span>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}
