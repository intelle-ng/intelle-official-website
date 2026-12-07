import type { Metadata } from "next";
import titleDeed from "@/assets/images/title-deed-keys.jpg";
import { CallToAction } from "@/components/cta/CallToAction";
import { PageHero } from "@/components/sections/PageHero";
import { Container } from "@/components/ui/Container";
import { bookingNav, contactNav } from "@/content/company";
import { PillarCard } from "@/components/ui/PillarCard";
import { rentals } from "@/content/rentals";

export const metadata: Metadata = {
  title: "Rentals",
  description:
    "Landlord and tenant verification, caution fees held in escrow, and standardized rental agreements across every Nigerian state and the FCT.",
};

const highlights = [
  { value: "36 + FCT", label: "One standard rental agreement" },
  { value: "Escrow", label: "Caution fees held securely" },
  { value: "90 / 60 / 30", label: "Day renewal notices" },
] as const;

export default function RentalsPage() {
  return (
    <>
      <PageHero
        label="Rentals"
        title="Fair, verified renting for landlords and tenants."
        intro={rentals.intro}
        image={titleDeed}
      />

      <section aria-label="Rental highlights" className="border-b border-line bg-ink-soft">
        <Container>
          <dl className="grid divide-y divide-line sm:grid-cols-3 sm:divide-x sm:divide-y-0">
            {highlights.map((item) => (
              <div key={item.label} className="px-2 py-8 sm:px-8">
                <dt className="text-sm tracking-[0.18em] text-muted uppercase">{item.label}</dt>
                <dd className="mt-2 font-display text-3xl font-bold text-brand">{item.value}</dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      <section aria-label="Rental services" className="py-24 sm:py-32">
        <Container className="grid gap-6 lg:grid-cols-3">
          {rentals.groups.map((group) => (
            <PillarCard key={group.title} {...group} />
          ))}
        </Container>
      </section>

      <CallToAction
        heading="Renting should be fair, documented"
        headingAccent="and protected."
        subtitle="Verified landlords and tenants, caution fees held in escrow, and one standard agreement in every state."
        primary={{ label: "Ask about rental services", href: contactNav.href }}
        secondary={bookingNav}
      />
    </>
  );
}
