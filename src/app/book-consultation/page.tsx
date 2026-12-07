import type { Metadata } from "next";
import consultHero from "@/assets/images/consult-hero.jpg";
import Link from "next/link";
import { ArrowRight, CalendarCheck, Check } from "lucide-react";
import { ConsultationForm } from "@/app/book-consultation/ConsultationForm";
import { PageHero } from "@/components/sections/PageHero";
import { Container } from "@/components/ui/Container";
import { ContourLines } from "@/components/ui/ContourLines";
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
        title="Speak with a Title & Escrow specialist."
        intro="Talk through your purchase, sale, development or tenancy before money or documents change hands, and find out how to keep it verifiable and protected."
        image={consultHero}
        imagePosition="80% 30%"
      />

      <section
        aria-label="Consultation booking"
        className="bg-paper py-16 text-ink sm:py-24"
      >
        <Container className="grid grid-cols-1 items-start gap-6 lg:grid-cols-[1.65fr_1fr]">
          {/* Booking form */}
          <div className="rounded-[1.75rem] bg-cloud p-6 sm:rounded-[2.25rem] sm:p-10 lg:p-14">
            <p className="inline-flex items-center gap-2.5 rounded-full border border-ink/10 bg-white py-1.5 pr-5 pl-1.5 text-xs font-bold tracking-[0.2em] uppercase sm:text-sm">
              <span className="inline-flex size-7 items-center justify-center rounded-full bg-brand-strong text-white">
                <CalendarCheck
                  aria-hidden="true"
                  className="size-3.5"
                  strokeWidth={2.2}
                />
              </span>
              Book a consultation
            </p>
            <h2 className="mt-7 font-display text-4xl leading-[1.05] font-light tracking-tight sm:text-5xl lg:text-6xl">
              When can we <span className="text-brand-dark">talk?</span>
            </h2>
            <div className="mt-10">
              <ConsultationForm />
            </div>
          </div>

          <aside className="space-y-6 lg:sticky lg:top-28">
            {/* How it works */}
            <div className="relative isolate overflow-hidden rounded-[1.75rem] bg-surface p-8 text-white sm:rounded-[2.25rem] sm:p-10">
              <ContourLines />
              <h2 className="font-display text-3xl font-medium tracking-tight sm:text-4xl">
                How it works
              </h2>
              <ol className="mt-7 space-y-5">
                {howItWorks.map((step, index) => (
                  <li key={step} className="flex gap-4">
                    <span
                      aria-hidden="true"
                      className="inline-flex size-8 shrink-0 items-center justify-center rounded-full bg-brand-strong text-sm font-bold"
                    >
                      {index + 1}
                    </span>
                    <p className="leading-relaxed text-paper/80">{step}</p>
                  </li>
                ))}
              </ol>
            </div>

            {/* Checklist */}
            <div className="rounded-[1.75rem] border border-ink/10 bg-white p-8 sm:rounded-[2.25rem] sm:p-10">
              <h2 className="text-sm font-bold tracking-[0.15em] text-ink/60 uppercase">
                Helpful to have ready
              </h2>
              <ul className="mt-5 space-y-4">
                {bringAlong.map((item) => (
                  <li key={item} className="flex gap-3 text-ink/85">
                    <span
                      aria-hidden="true"
                      className="inline-flex size-6 shrink-0 items-center justify-center rounded-full bg-brand/10 text-brand-dark"
                    >
                      <Check className="size-3.5" strokeWidth={2.5} />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
              <p className="mt-7 border-t border-ink/10 pt-6 text-ink/70">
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
            </div>
          </aside>
        </Container>
      </section>
    </>
  );
}
