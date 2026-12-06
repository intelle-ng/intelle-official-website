import Image from "next/image";
import developmentSite from "@/assets/images/development-site.jpg";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Container } from "@/components/ui/Container";
import { company } from "@/content/company";

type Props = {
  heading?: string;
  actionLabel?: string;
};

/** Closing banner modelled on the deck's final slide. */
export function CtaBand({
  heading = company.promise,
  actionLabel = "Start a conversation",
}: Props) {
  return (
    <section aria-labelledby="cta-heading" className="relative overflow-hidden">
      <Image
        src={developmentSite}
        alt=""
        fill
        placeholder="blur"
        sizes="100vw"
        className="object-cover"
      />
      <div aria-hidden="true" className="absolute inset-0 bg-ink/80" />
      <Container className="relative py-20 sm:py-28">
        <div className="mx-auto max-w-4xl border border-brand bg-ink/85 px-6 py-14 text-center shadow-2xl backdrop-blur-sm sm:px-14">
          <h2
            id="cta-heading"
            className="font-display text-3xl leading-tight font-bold text-white sm:text-4xl lg:text-5xl"
          >
            {heading}
          </h2>
          <span aria-hidden="true" className="mx-auto mt-8 block h-1.5 w-24 bg-brand" />
          <p className="mt-8 text-lg font-bold text-brand">{company.name}</p>
          <p className="mt-1 text-paper/85">{company.disciplines.join(" · ")}</p>
          <div className="mt-10 flex justify-center">
            <ButtonLink href="/contact">{actionLabel}</ButtonLink>
          </div>
        </div>
      </Container>
    </section>
  );
}
