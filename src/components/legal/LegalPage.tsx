import Link from "next/link";
import { ArrowRight, ShieldCheck } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { ContourLines } from "@/components/ui/ContourLines";
import {
  legalLastUpdated,
  type LegalBlock,
  type LegalDocument,
} from "@/content/legal";
import type { NavItem } from "@/content/company";

type Props = {
  document: LegalDocument;
  /** The other policy, linked at the end of the document. */
  related: NavItem;
};

function Block({ block }: { block: LegalBlock }) {
  if (typeof block === "string") {
    return <p className="leading-relaxed text-ink/75 sm:text-lg">{block}</p>;
  }
  return (
    <ul className="space-y-3">
      {block.list.map((item) => (
        <li
          key={item}
          className="flex gap-3 leading-relaxed text-ink/75 sm:text-lg"
        >
          <span
            aria-hidden="true"
            className="mt-2.5 size-1.5 shrink-0 rounded-full bg-brand"
          />
          {item}
        </li>
      ))}
    </ul>
  );
}

/** A policy document: dark title card, then the sections with a sticky contents list on large screens. */
export function LegalPage({ document, related }: Props) {
  return (
    <>
      <section aria-labelledby="page-heading" className="bg-paper p-3 sm:p-4">
        <div className="relative isolate overflow-hidden rounded-[1.75rem] bg-surface px-6 pt-36 pb-12 text-white sm:rounded-[2.25rem] sm:px-10 sm:pt-44 sm:pb-16 lg:px-16">
          <ContourLines />
          <p className="inline-flex items-center gap-2.5 rounded-full border border-white/20 bg-white/5 py-1.5 pr-5 pl-1.5 text-xs font-bold tracking-[0.2em] uppercase sm:text-sm">
            <span className="inline-flex size-7 items-center justify-center rounded-full bg-brand-strong">
              <ShieldCheck
                aria-hidden="true"
                className="size-3.5"
                strokeWidth={2.2}
              />
            </span>
            Policies
          </p>
          <h1
            id="page-heading"
            className="mt-7 font-display text-[2.6rem] leading-[1.04] font-light tracking-tight sm:text-6xl lg:text-7xl"
          >
            {document.title}
          </h1>
          <p className="mt-6 text-sm text-paper/60">
            Last updated {legalLastUpdated}
          </p>
        </div>
      </section>

      <div className="bg-paper py-16 text-ink sm:py-24">
        <Container className="grid grid-cols-1 gap-12 lg:grid-cols-[16rem_1fr] lg:gap-20">
          <nav
            aria-label="On this page"
            className="lg:sticky lg:top-32 lg:self-start"
          >
            <h2 className="text-xs font-bold tracking-[0.2em] text-ink/50 uppercase">
              On this page
            </h2>
            <ol className="mt-4 space-y-2.5 border-l border-ink/10">
              {document.sections.map((section) => (
                <li key={section.id}>
                  <a
                    href={`#${section.id}`}
                    className="-ml-px block border-l border-transparent pl-4 text-ink/65 transition-colors hover:border-brand hover:text-ink"
                  >
                    {section.title}
                  </a>
                </li>
              ))}
            </ol>
          </nav>

          <article className="max-w-3xl">
            <p className="text-xl leading-relaxed text-ink sm:text-2xl">
              {document.intro}
            </p>

            {document.sections.map((section) => (
              <section
                key={section.id}
                id={section.id}
                aria-labelledby={`${section.id}-heading`}
                className="mt-12 scroll-mt-32 border-t border-ink/10 pt-10"
              >
                <h2
                  id={`${section.id}-heading`}
                  className="font-display text-2xl font-medium tracking-tight sm:text-3xl"
                >
                  {section.title}
                </h2>
                <div className="mt-5 space-y-5">
                  {section.body.map((block, index) => (
                    <Block key={index} block={block} />
                  ))}
                </div>
              </section>
            ))}

            <div className="mt-14 flex flex-wrap gap-x-8 gap-y-4 rounded-[1.5rem] bg-mist p-6 sm:p-8">
              <Link
                href={related.href}
                className="group inline-flex items-center gap-2 font-medium text-ink"
              >
                Read our {related.label}
                <ArrowRight
                  aria-hidden="true"
                  className="size-4 transition-transform group-hover:translate-x-1"
                />
              </Link>
              <Link
                href="/contact"
                className="group inline-flex items-center gap-2 font-medium text-ink"
              >
                Contact us
                <ArrowRight
                  aria-hidden="true"
                  className="size-4 transition-transform group-hover:translate-x-1"
                />
              </Link>
            </div>
          </article>
        </Container>
      </div>
    </>
  );
}
