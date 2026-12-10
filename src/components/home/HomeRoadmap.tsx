import Link from "next/link";
import { ArrowRight, ShieldCheck } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { ContourLines } from "@/components/ui/ContourLines";
import { roadmap } from "@/content/company";

/** Dark panel with the four growth phases as large figures. */
export function HomeRoadmap() {
  return (
    <section
      aria-labelledby="roadmap-heading"
      className="bg-paper px-3 pt-3 sm:px-4 sm:pt-4"
    >
      <div className="relative isolate overflow-hidden rounded-[1.75rem] bg-surface py-16 text-white sm:rounded-[2.25rem] sm:py-24">
        <ContourLines />
        <Container>
          <p className="inline-flex items-center gap-2.5 rounded-full border border-white/20 bg-white/5 py-1.5 pr-5 pl-1.5 text-xs font-bold tracking-[0.2em] uppercase sm:text-sm">
            <span className="inline-flex size-7 items-center justify-center rounded-full bg-brand-strong">
              <ShieldCheck
                aria-hidden="true"
                className="size-3.5"
                strokeWidth={2.2}
              />
            </span>
            Growth roadmap
          </p>
          <h2
            id="roadmap-heading"
            className="mt-7 font-display text-4xl leading-[1.05] font-light tracking-tight sm:text-6xl lg:text-7xl"
          >
            From Lagos and Abuja.
            <span className="block text-brand">To all 36 states.</span>
          </h2>

          <ol className="mt-14 grid gap-10 sm:mt-20 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
            {roadmap.phases.map((phase) => (
              <li key={phase.phase} className="border-t border-white/15 pt-8">
                <p
                  aria-hidden="true"
                  className="font-display text-6xl leading-none font-light tracking-tight text-brand sm:text-7xl"
                >
                  {String(phase.phase).padStart(2, "0")}
                </p>
                <h3 className="mt-6 font-display text-2xl font-medium tracking-tight">
                  <span className="sr-only">Phase {phase.phase}: </span>
                  {phase.title}
                </h3>
                <p className="mt-3 leading-relaxed text-paper/65">
                  {phase.points.slice(0, 3).join(" · ")}
                </p>
              </li>
            ))}
          </ol>

          <Link
            href="/about#roadmap"
            className="group mt-14 inline-flex items-center gap-2 border-b border-white/25 pb-1.5 font-medium transition-colors hover:border-white"
          >
            Read the full roadmap
            <ArrowRight
              aria-hidden="true"
              className="size-4 transition-transform group-hover:translate-x-1"
            />
          </Link>
        </Container>
      </div>
    </section>
  );
}
