import Image from "next/image";
import cautionImage from "@/assets/images/caution.jpg";
import skyline from "@/assets/images/hero-lagos-skyline.jpg";
import rentalHero from "@/assets/images/rental-hero.jpg";
import { Container } from "@/components/ui/Container";
import { PillLink } from "@/components/ui/PillLink";
import { RotatingBadge } from "@/components/ui/RotatingBadge";
import { SectionPill } from "@/components/ui/SectionPill";
import { company } from "@/content/company";

/** Leaf-shaped photo thumbnails: two opposite corners rounded fully. */
const leafThumbs = [
  { image: skyline, className: "rounded-tl-[4rem] rounded-br-[4rem]" },
  { image: rentalHero, className: "rounded-tr-[4rem] rounded-bl-[4rem]" },
] as const;

/** Company story on a light panel: headline and photo thumbnails, then the main photo and copy. */
export function HomeAbout() {
  return (
    <section
      aria-labelledby="about-heading"
      className="bg-paper px-3 text-ink sm:px-4"
    >
      <div className="rounded-[1.75rem] bg-mist py-16 sm:rounded-[2.25rem] sm:py-24">
        <Container className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-20">
          <div className="flex flex-col">
            <SectionPill>About Intelle</SectionPill>
            <h2
              id="about-heading"
              className="mt-7 font-display text-4xl leading-[1.05] font-light tracking-tight sm:text-5xl lg:text-6xl"
            >
              Trust isn&apos;t a feeling.{" "}
              <span className="text-brand-dark">It&apos;s a process.</span>
            </h2>

            <div
              aria-hidden="true"
              className="mt-12 hidden items-end gap-5 sm:flex lg:mt-auto"
            >
              {leafThumbs.map((thumb) => (
                <span
                  key={thumb.image.src}
                  className={`relative h-40 w-32 overflow-hidden lg:h-48 lg:w-40 ${thumb.className}`}
                >
                  <Image
                    src={thumb.image}
                    alt=""
                    fill
                    sizes="160px"
                    className="object-cover"
                  />
                </span>
              ))}
              <span className="relative flex size-32 items-center justify-center rounded-full bg-surface lg:size-36">
                <RotatingBadge className="relative flex" />
              </span>
            </div>
          </div>

          <div>
            <div className="relative aspect-4/3 overflow-hidden rounded-[1.75rem] sm:rounded-[2.25rem]">
              <Image
                src={cautionImage}
                alt="Abuja's National Mosque and city skyline from the road"
                fill
                placeholder="blur"
                sizes="(min-width: 1024px) 45vw, 100vw"
                className="object-cover object-[center_30%]"
              />
            </div>
            <p className="mt-8 text-xl leading-relaxed text-ink sm:text-2xl">
              {company.motto}
            </p>
            <p className="mt-5 text-lg leading-relaxed text-ink/65">
              Through practical expertise, diligent administration and
              technology, we make property transactions more transparent,
              efficient and dependable for everyone involved.
            </p>
            <div className="mt-8">
              <PillLink href="/about" variant="light">
                More about Intelle
              </PillLink>
            </div>
          </div>
        </Container>
      </div>
    </section>
  );
}
