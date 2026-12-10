import { Plus } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { PillLink } from "@/components/ui/PillLink";
import { SectionPill } from "@/components/ui/SectionPill";
import { contactNav } from "@/content/company";
import { faqs } from "@/content/home";

/** Questions as native disclosure widgets: keyboard and screen-reader friendly with no script. */
export function HomeFaq() {
  return (
    <section
      aria-labelledby="faq-heading"
      className="bg-paper py-20 text-ink sm:py-28"
    >
      <Container className="grid grid-cols-1 gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <div>
          <SectionPill>FAQ</SectionPill>
          <h2
            id="faq-heading"
            className="mt-7 font-display text-4xl leading-[1.05] font-light tracking-tight sm:text-5xl lg:text-6xl"
          >
            Questions, <span className="text-brand-dark">answered.</span>
          </h2>
          <p className="mt-6 max-w-sm text-lg leading-relaxed text-ink/70">
            Can&apos;t find what you&apos;re looking for? Our team is happy to
            talk through your transaction.
          </p>
          <div className="mt-10">
            <PillLink href={contactNav.href} variant="dark">
              Talk to a specialist
            </PillLink>
          </div>
        </div>

        <div className="space-y-4">
          {faqs.map((faq) => (
            <details
              key={faq.question}
              className="group rounded-[1.5rem] border border-ink/10 bg-white transition-colors open:bg-mist sm:rounded-[1.75rem]"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 p-6 text-lg font-medium sm:p-7 sm:text-xl [&::-webkit-details-marker]:hidden">
                {faq.question}
                <span
                  aria-hidden="true"
                  className="inline-flex size-11 shrink-0 items-center justify-center rounded-full bg-mist transition-[transform,background-color] duration-300 group-open:rotate-45 group-open:bg-white"
                >
                  <Plus className="size-5" />
                </span>
              </summary>
              <p className="-mt-2 px-6 pb-7 leading-relaxed text-ink/70 sm:px-7 sm:text-lg">
                {faq.answer}
              </p>
            </details>
          ))}
        </div>
      </Container>
    </section>
  );
}
