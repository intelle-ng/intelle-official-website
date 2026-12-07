import type { Metadata } from "next";
import titleDeed from "@/assets/images/title-deed-keys.jpg";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { ConsultationForm } from "@/app/book-consultation/ConsultationForm";
import { PageHero } from "@/components/sections/PageHero";
import { Container } from "@/components/ui/Container";
import { contactNav } from "@/content/company";

export const metadata: Metadata = {
  title: "Book a Consultation",
  description:
    "Book a consultation with Intelle Title & Escrow about buying, selling, off-plan escrow, title verification, settlement or rentals.",
};

const howItWorks = [
  "Choose a topic, how you'd like to meet, and a day and time that suit you.",
  "We match you with the right specialist and email to confirm the time.",
  "You talk through your transaction and leave with clear next steps.",
] as const;

const bringAlong = [
  "The property's address or location",
  "Any title documents you already have",
  "Who else is involved: seller, developer, agent or lawyer",
  "Your timeline and payment plan",
] as const;

export default function BookConsultationPage() {
  return (
    <>
      <PageHero
        label="Book a consultation"
        title="Speak with a title & escrow specialist."
        intro="Talk through your purchase, sale, development or tenancy before money or documents change hands, and find out how to keep it verifiable and protected."
        image={titleDeed}
      />

      <section
        aria-label="Consultation booking"
        className="bg-cloud py-20 text-ink sm:py-28"
      >
        <Container className="grid grid-cols-1 items-start gap-14 lg:grid-cols-[1fr_1.7fr]">
          <aside className="space-y-12 lg:sticky lg:top-28">
            <div>
              <h2 className="font-display text-2xl font-bold">How it works</h2>
              <span
                aria-hidden="true"
                className="mt-4 block h-1.5 w-20 bg-brand"
              />
              <ol className="mt-7 space-y-5">
                {howItWorks.map((step, index) => (
                  <li key={step} className="flex gap-4">
                    <span
                      aria-hidden="true"
                      className="font-display text-2xl leading-none font-bold text-brand-dark"
                    >
                      {index + 1}
                    </span>
                    <p className="leading-relaxed text-ink/80">{step}</p>
                  </li>
                ))}
              </ol>
            </div>

            <div>
              <h2 className="font-display text-2xl font-bold">
                Helpful to have ready
              </h2>
              <ul className="mt-5 space-y-3">
                {bringAlong.map((item) => (
                  <li key={item} className="flex gap-3 text-ink/80">
                    <Check
                      aria-hidden="true"
                      className="mt-0.5 size-5 shrink-0 text-brand-dark"
                    />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <p className="border-t border-ink/10 pt-6 text-ink/70">
              Just have a quick question?{" "}
              <Link
                href={contactNav.href}
                className="group inline-flex items-center gap-1 font-bold text-brand-dark hover:underline"
              >
                Send us a message
                <ArrowRight
                  aria-hidden="true"
                  className="size-4 transition-transform group-hover:translate-x-0.5"
                />
              </Link>
            </p>
          </aside>

          <div className="border border-ink/10 bg-white/60 p-6 shadow-sm sm:p-10">
            <ConsultationForm />
          </div>
        </Container>
      </section>
    </>
  );
}
