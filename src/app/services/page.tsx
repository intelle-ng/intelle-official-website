import type { Metadata } from "next";
import Image from "next/image";
import { Check, ShieldCheck } from "lucide-react";
import transactionTeam from "@/assets/images/trans.jpg";
import escrowImage from "@/assets/images/escrow.jpg";
import servicesHero from "@/assets/images/services-hero.jpg";
import settlementImage from "@/assets/images/settlement.jpg";
import titleDeed from "@/assets/images/title-deed-keys.jpg";
import { CallToAction } from "@/components/cta/CallToAction";
import { PageHero } from "@/components/sections/PageHero";
import {
  ServiceStack,
  type ServiceCard,
} from "@/components/services/ServiceStack";
import { Container } from "@/components/ui/Container";
import { PillLink } from "@/components/ui/PillLink";
import { bookingNav, contactNav } from "@/content/company";
import {
  escrowProcess,
  serviceLines,
  type ServiceLine,
} from "@/content/services";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Escrow, title and settlement services for Nigerian property: off-plan development escrow, title investigations, due diligence, closing coordination and document custody.",
};

const cardExtras: Record<
  ServiceLine["id"],
  Pick<ServiceCard, "image" | "action">
> = {
  escrow: {
    image: escrowImage,
    action: { label: "Ask about escrow", href: contactNav.href },
  },
  title: {
    image: titleDeed,
    action: { label: "Ask about a title search", href: contactNav.href },
  },
  settlement: {
    image: settlementImage,
    action: { label: "Plan your closing", href: bookingNav.href },
  },
};

const serviceCards: readonly ServiceCard[] = serviceLines.map((line) => ({
  ...line,
  ...cardExtras[line.id],
}));

/** Small pill label above section headlines. */
function SectionPill({ children }: { children: string }) {
  return (
    <p className="inline-flex items-center gap-2.5 rounded-full border border-ink/10 bg-white py-1.5 pr-5 pl-1.5 text-xs font-bold tracking-[0.2em] uppercase sm:text-sm">
      <span className="inline-flex size-7 items-center justify-center rounded-full bg-brand-strong text-white">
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

export default function ServicesPage() {
  return (
    <>
      <PageHero
        label="Services"
        title="Everything under one roof."
        intro="From the first title search to the final signed document, we stand between buyers, sellers and developers as a neutral, accountable party."
        image={servicesHero}
        imagePosition="70% 35%"
      />

      {/* Service lines */}
      <section
        aria-labelledby="services-heading"
        className="bg-paper py-20 text-ink sm:py-28"
      >
        <Container>
          <SectionPill>What we do</SectionPill>
          <div className="mt-7 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between lg:gap-16">
            <h2
              id="services-heading"
              className="font-display text-4xl leading-[1.05] font-light tracking-tight sm:text-5xl lg:text-6xl"
            >
              Three ways to{" "}
              <span className="text-brand-dark">protect your deal.</span>
            </h2>
            <p className="max-w-md text-lg leading-relaxed text-ink/70">
              Each service stands alone or works together as one protected
              transaction, from first search to final signature.
            </p>
          </div>
          <div className="mt-14">
            <ServiceStack services={serviceCards} />
          </div>
        </Container>
      </section>

      {/* What you get */}
      <section
        aria-labelledby="benefits-heading"
        className="bg-paper px-3 pb-3 text-ink sm:px-4 sm:pb-4"
      >
        <div className="rounded-[1.75rem] bg-mist py-14 sm:rounded-[2.25rem] sm:py-20 lg:py-24">
          <Container className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:items-stretch lg:gap-20">
            <div className="relative aspect-[4/3.6] overflow-hidden rounded-[1.75rem] sm:rounded-[2.25rem] lg:aspect-auto lg:h-full">
              <Image
                src={transactionTeam}
                alt="A team reviewing a property transaction together around a laptop"
                fill
                placeholder="blur"
                sizes="(min-width: 1024px) 45vw, 100vw"
                className="object-cover object-[center_35%]"
              />
            </div>

            <div>
              <h2
                id="benefits-heading"
                className="font-display text-4xl leading-[1.05] font-light tracking-tight sm:text-5xl lg:text-6xl"
              >
                What you get with{" "}
                <span className="text-brand-dark">Intelle.</span>
              </h2>
              <ul className="mt-10 divide-y divide-ink/10 border-b border-ink/10">
                {escrowProcess.map((step) => (
                  <li key={step.title} className="flex gap-5 py-5">
                    <span
                      aria-hidden="true"
                      className="mt-0.5 inline-flex size-9 shrink-0 items-center justify-center rounded-full bg-brand/10 text-brand-dark"
                    >
                      <Check className="size-4" strokeWidth={2.5} />
                    </span>
                    <span>
                      <span className="block text-xl text-ink">
                        {step.title}
                      </span>
                      <span className="mt-1 block leading-relaxed text-ink/65">
                        {step.detail}
                      </span>
                    </span>
                  </li>
                ))}
              </ul>
              <div className="mt-10">
                <PillLink href={bookingNav.href} variant="dark">
                  Book a free consultation
                </PillLink>
              </div>
            </div>
          </Container>
        </div>
      </section>

      <CallToAction
        heading="Ready to make your next property transaction"
        headingAccent="verifiable and protected?"
      />
    </>
  );
}
