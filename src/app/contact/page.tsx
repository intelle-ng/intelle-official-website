import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { EnquiryForm } from "@/app/contact/EnquiryForm";
import { PageHero } from "@/components/sections/PageHero";
import { Container } from "@/components/ui/Container";
import { bookingNav, company } from "@/content/company";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Talk to Intelle Title & Escrow about escrow, title investigation, settlement, rental services or partnerships.",
};

const nextSteps = [
  "We review your enquiry and match it to the right specialist.",
  "We contact you to understand the property, the parties and your timeline.",
  "You receive a clear scope of work and quote before anything begins.",
] as const;

export default function ContactPage() {
  return (
    <>
      <PageHero
        title="Talk to our team"
        eyebrow="Buyers · Sellers · Developers · Landlords · Partners"
        intro="Tell us about the property and the transaction. We'll come back to you with how we can make it verifiable, protected, and settled with confidence."
      />

      <section aria-label="Enquiry form" className="bg-cloud py-20 text-ink sm:py-28">
        <Container className="grid gap-14 lg:grid-cols-[1fr_1.6fr]">
          <aside>
            <h2 className="font-display text-3xl font-bold">What happens next</h2>
            <span aria-hidden="true" className="mt-4 block h-1.5 w-20 bg-brand" />
            <ol className="mt-8 space-y-6">
              {nextSteps.map((step, index) => (
                <li key={step} className="flex gap-5">
                  <span aria-hidden="true" className="font-display text-3xl leading-none font-bold text-brand-dark">
                    {index + 1}
                  </span>
                  <p className="leading-relaxed text-ink/80">{step}</p>
                </li>
              ))}
            </ol>
            <div className="mt-10 border-l-[6px] border-brand bg-white p-6">
              <p className="font-display text-lg font-bold">Ready to talk it through?</p>
              <p className="mt-1.5 text-ink/75">
                Pick a time to speak with a specialist by video, phone or in person.
              </p>
              <Link
                href={bookingNav.href}
                className="group mt-4 inline-flex items-center gap-1.5 font-bold text-brand-dark hover:underline"
              >
                {bookingNav.label}
                <ArrowRight
                  aria-hidden="true"
                  className="size-4 transition-transform group-hover:translate-x-0.5"
                />
              </Link>
            </div>
            <p className="mt-8 border-t border-ink/10 pt-6 text-ink/70">
              Online at <span className="font-bold text-ink">{company.displayUrl}</span>
            </p>
          </aside>
          <div className="border border-ink/10 bg-white/60 p-6 shadow-sm sm:p-10">
            <EnquiryForm />
          </div>
        </Container>
      </section>
    </>
  );
}
