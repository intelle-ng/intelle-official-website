import Image, { type StaticImageData } from "next/image";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

type Props = {
  title: string;
  eyebrow?: string;
  intro: string;
  image?: StaticImageData;
  /** CSS object-position for the photo, to keep its subject in frame. */
  imagePosition?: string;
};

/** Top-of-page banner for inner pages, echoing the deck's slide headers. */
export function PageHero({
  title,
  eyebrow,
  intro,
  image,
  imagePosition = "70% center",
}: Props) {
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
            style={{ objectPosition: imagePosition }}
            className="object-cover opacity-70"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-linear-to-r from-ink from-25% via-ink/80 via-50% to-ink/10"
          />
        </>
      )}
      <Container className="relative pt-36 pb-20 sm:pt-44 sm:pb-28">
        <SectionHeading as="h1" title={title} eyebrow={eyebrow} intro={intro} />
      </Container>
    </section>
  );
}
