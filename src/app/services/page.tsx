import type { Metadata } from "next";
import developmentSite from "@/assets/images/development-site.jpg";
import { CallToAction } from "@/components/cta/CallToAction";
import { EscrowProcess } from "@/components/sections/EscrowProcess";
import { PageHero } from "@/components/sections/PageHero";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Container } from "@/components/ui/Container";
import { PillarCard } from "@/components/ui/PillarCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { fees, serviceLines } from "@/content/services";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Escrow, title and settlement services for Nigerian property: off-plan development escrow, title investigations, due diligence, closing coordination and document custody.",
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        label="Services"
        title="Title, escrow and settlement, under one roof."
        intro="From the first title search to the final signed document, we stand between buyers, sellers and developers as a neutral, accountable party."
        image={developmentSite}
      />

      <section aria-label="Service lines" className="py-24 sm:py-32">
        <Container className="grid gap-6 lg:grid-cols-3">
          {serviceLines.map((line) => (
            <PillarCard
              key={line.id}
              id={line.id}
              title={line.title}
              icon={line.icon}
              points={line.points}
            >
              {line.summary}
            </PillarCard>
          ))}
        </Container>
      </section>

      <section aria-labelledby="process-heading" className="border-y border-line bg-ink-soft py-24 sm:py-32">
        <Container>
          <SectionHeading
            id="process-heading"
            title="How a milestone escrow works"
            eyebrow="Buyer protection · Seller confidence"
          />
          <div className="mt-14">
            <EscrowProcess />
          </div>
        </Container>
      </section>

      <section aria-labelledby="fees-heading" className="bg-cloud py-24 text-ink sm:py-32">
        <Container>
          <SectionHeading
            id="fees-heading"
            tone="light"
            title="How our fees work"
            eyebrow="Transparent, service-based pricing"
            intro="You pay for the specific work done on your transaction: a mix of transactional fees and recurring subscriptions for partners. Contact us for a quote on your transaction."
          />
          <ul className="mt-14 grid gap-4 md:grid-cols-2">
            {fees.map((fee) => (
              <li
                key={fee.title}
                className="border border-ink/10 border-l-[6px] border-l-brand bg-white px-7 py-6 transition-shadow duration-300 hover:shadow-lg"
              >
                <h3 className="font-display text-xl font-bold text-brand-dark">{fee.title}</h3>
                <p className="mt-1.5 text-ink/75">{fee.basis}</p>
              </li>
            ))}
          </ul>
          <div className="mt-12">
            <ButtonLink href="/contact">Request a quote</ButtonLink>
          </div>
        </Container>
      </section>

      <CallToAction
        heading="Ready to make your next property transaction"
        headingAccent="verifiable and protected?"
      />
    </>
  );
}
