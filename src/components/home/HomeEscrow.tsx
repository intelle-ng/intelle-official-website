import {
  BadgeCheck,
  FileSearch,
  HardHat,
  Vault,
  type LucideIcon,
} from "lucide-react";
import { Container } from "@/components/ui/Container";
import { PillLink } from "@/components/ui/PillLink";
import { SectionPill } from "@/components/ui/SectionPill";
import { bookingNav } from "@/content/company";
import { escrowProcess } from "@/content/services";

/** Icons in the same order as `escrowProcess`. */
const stepIcons: readonly LucideIcon[] = [
  FileSearch,
  Vault,
  HardHat,
  BadgeCheck,
];

/** Headline on the left, the four escrow steps as white cards on the right; cards turn dark on hover. */
export function HomeEscrow() {
  return (
    <section
      aria-labelledby="escrow-heading"
      className="bg-paper px-3 text-ink sm:px-4"
    >
      <div className="rounded-[1.75rem] bg-mist py-16 sm:rounded-[2.25rem] sm:py-24">
        <Container className="grid grid-cols-1 gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div>
            <SectionPill>How escrow works</SectionPill>
            <h2
              id="escrow-heading"
              className="mt-7 font-display text-4xl leading-[1.05] font-light tracking-tight sm:text-5xl lg:text-6xl"
            >
              Your money moves{" "}
              <span className="text-brand-dark">
                only when the work is done.
              </span>
            </h2>
            <p className="mt-6 max-w-md text-lg leading-relaxed text-ink/70">
              Off-plan buyers should never pay for progress they cannot see.
              With Intelle, funds move only when work is independently
              certified.
            </p>
            <div className="mt-10">
              <PillLink href={bookingNav.href} variant="dark">
                {bookingNav.label}
              </PillLink>
            </div>
          </div>

          <ol className="grid gap-4 sm:grid-cols-2 lg:gap-5">
            {escrowProcess.map((step, index) => {
              const Icon = stepIcons[index % stepIcons.length];
              return (
                <li
                  key={step.title}
                  className="group flex min-h-72 flex-col justify-between rounded-[1.75rem] border border-ink/10 bg-white p-7 transition-colors duration-300 hover:border-surface hover:bg-surface sm:p-8"
                >
                  <div className="flex items-start justify-between">
                    <span
                      aria-hidden="true"
                      className="inline-flex size-16 items-center justify-center rounded-full rounded-bl-md bg-brand/10 text-brand-dark transition-colors duration-300 group-hover:bg-brand-strong group-hover:text-white"
                    >
                      <Icon className="size-6" strokeWidth={1.75} />
                    </span>
                    <span
                      aria-hidden="true"
                      className="text-sm font-medium text-ink/45 transition-colors duration-300 group-hover:text-paper/60"
                    >
                      Step {index + 1}
                    </span>
                  </div>
                  <div className="mt-10">
                    <h3 className="font-display text-2xl font-medium tracking-tight transition-colors duration-300 group-hover:text-white">
                      {step.title}
                    </h3>
                    <p className="mt-3 leading-relaxed text-ink/65 transition-colors duration-300 group-hover:text-paper/75">
                      {step.detail}
                    </p>
                  </div>
                </li>
              );
            })}
          </ol>
        </Container>
      </div>
    </section>
  );
}
