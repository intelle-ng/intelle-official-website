"use client";

import Image, { type StaticImageData } from "next/image";
import { useState } from "react";
import developmentSite from "@/assets/images/development-site.jpg";
import skyline from "@/assets/images/hero-lagos-skyline.jpg";
import handshake from "@/assets/images/partners-handshake.jpg";
import titleDeed from "@/assets/images/title-deed-keys.jpg";

type Slide = {
  src: StaticImageData;
  alt: string;
  /** Focal point so the subject stays visible when the image is cropped. */
  position: string;
};

const slides: readonly Slide[] = [
  { src: skyline, alt: "Lagos waterfront skyline at dusk", position: "70% center" },
  { src: developmentSite, alt: "Surveyors checking a housing development under construction", position: "center" },
  { src: titleDeed, alt: "House keys resting on a property title deed", position: "center" },
  { src: handshake, alt: "Two professionals shaking hands to close a deal", position: "center 30%" },
];

/**
 * Auto-advancing photo carousel for the hero. Advancing is driven by the
 * progress bar's CSS animation ending, so it pauses on hover and stops
 * entirely when the visitor prefers reduced motion.
 */
export function HeroSlideshow() {
  const [active, setActive] = useState(0);
  const advance = () => setActive((current) => (current + 1) % slides.length);

  return (
    // Not interactive itself so the hero text above stays clickable; only the controls opt back in.
    <div className="pointer-events-none absolute inset-0">
      <div className="absolute inset-0 -z-20 overflow-hidden lg:left-[42%]">
        {slides.map((slide, index) => {
          const isActive = index === active;
          return (
            <Image
              key={slide.alt}
              src={slide.src}
              alt={isActive ? slide.alt : ""}
              aria-hidden={!isActive}
              fill
              priority={index === 0}
              placeholder="blur"
              sizes="(min-width: 1024px) 60vw, 100vw"
              style={{ objectPosition: slide.position }}
              className={`object-cover transition-[opacity,transform] duration-[1200ms,7000ms] ease-out motion-reduce:transition-none ${isActive ? "scale-100 opacity-100" : "scale-105 opacity-0"}`}
            />
          );
        })}
      </div>

      {/* Fades the photo into the solid left panel, like the deck's title slide. */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-ink/80 lg:bg-transparent lg:bg-linear-to-r lg:from-ink lg:from-42% lg:via-ink/70 lg:via-55% lg:to-ink/0 lg:to-80%"
      />
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 -z-10 h-48 bg-linear-to-t from-ink/90 to-transparent"
      />

      <div className="absolute inset-x-0 bottom-0 z-10">
        <div className="mx-auto flex max-w-7xl justify-end px-5 pb-10 sm:px-8">
          <div
            role="group"
            aria-label="Choose hero photo"
            className="pointer-events-auto flex gap-2.5"
          >
            {slides.map((slide, index) => {
              const isActive = index === active;
              return (
                <button
                  key={slide.alt}
                  type="button"
                  aria-label={`Show photo ${index + 1} of ${slides.length}: ${slide.alt}`}
                  aria-current={isActive}
                  onClick={() => setActive(index)}
                  className="flex h-6 w-10 items-center sm:w-12"
                >
                  <span className="block h-0.5 w-full overflow-hidden bg-white/30">
                    {isActive && (
                      <span
                        key={active}
                        onAnimationEnd={advance}
                        className="block h-full origin-left animate-slide-progress bg-white group-hover/slides:[animation-play-state:paused] motion-reduce:animate-none motion-reduce:scale-x-100"
                      />
                    )}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
