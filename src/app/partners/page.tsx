import type { Metadata } from "next";
import Image from "next/image";
import handshake from "@/assets/images/partners-handshake.jpg";
import { CallToAction } from "@/components/cta/CallToAction";
import { PageHero } from "@/components/sections/PageHero";
import { Container } from "@/components/ui/Container";
import { bookingNav, contactNav } from "@/content/company";
import { IconBadge } from "@/components/ui/Icon";
import { partners } from "@/content/partners";

export const metadata: Metadata = {
  title: "Strategic Partnerships",
  description:
    "How Intelle works with real estate attorneys, banks, property developers, surveyors and engineers to deliver trusted property transactions.",
};

export default function PartnersPage() {
  return (
    <>
      <PageHero
        label="Partners"
        title={`${partners.headline}.`}
        intro={partners.intro}
        image={handshake}
        imagePosition="center 30%"
      />

      <section aria-label="Partner network" className="py-24 sm:py-32">
        <Container className="grid items-start gap-14 lg:grid-cols-[1.25fr_1fr]">
          <ul className="space-y-5">
            {partners.types.map((type) => (
              <li
                key={type.title}
                className="flex gap-6 border border-line border-l-[6px] border-l-brand bg-surface p-6 transition-colors duration-300 hover:border-brand/40 hover:border-l-brand sm:p-8"
              >
                <IconBadge name={type.icon} />
                <div>
                  <h2 className="font-display text-2xl font-bold text-brand">{type.title}</h2>
                  <p className="mt-2 leading-relaxed text-paper/90">{type.roles.join(" · ")}</p>
                </div>
              </li>
            ))}
          </ul>
          <figure className="lg:sticky lg:top-28">
            <Image
              src={handshake}
              alt="Two professionals shaking hands in an office"
              placeholder="blur"
              sizes="(min-width: 1024px) 40vw, 100vw"
              className="w-full object-cover"
            />
            <span aria-hidden="true" className="mt-3 block h-3 w-full bg-brand" />
          </figure>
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
