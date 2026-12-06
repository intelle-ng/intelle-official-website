import Image, { type StaticImageData } from "next/image";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

type Props = {
  title: string;
  eyebrow: string;
  intro: string;
  image?: StaticImageData;
};

/** Top-of-page banner for inner pages, echoing the deck's slide headers. */
export function PageHero({ title, eyebrow, intro, image }: Props) {
  return (
    <section className="relative overflow-hidden border-b border-line">
      {image && (
        <>
          <Image
            src={image}
            alt=""
            fill
            priority
            placeholder="blur"
            sizes="100vw"
            className="object-cover opacity-35"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-linear-to-r from-ink via-ink/90 to-ink/40"
          />
        </>
      )}
      <Container className="relative pt-36 pb-20 sm:pt-44 sm:pb-28">
        <SectionHeading as="h1" title={title} eyebrow={eyebrow} intro={intro} />
      </Container>
    </section>
  );
}
