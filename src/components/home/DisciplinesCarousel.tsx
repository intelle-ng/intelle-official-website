import {
  Database,
  FileSearch,
  Handshake,
  House,
  ShieldCheck,
  type LucideIcon,
} from "lucide-react";
import { Container } from "@/components/ui/Container";

type Discipline = { label: string; Icon: LucideIcon };

const disciplines: readonly Discipline[] = [
  { label: "Title Verification", Icon: FileSearch },
  { label: "Escrow", Icon: ShieldCheck },
  { label: "Settlement", Icon: Handshake },
  { label: "Property Data", Icon: Database },
  { label: "Rentals", Icon: House },
];

/** Repeats per copy, so the row is always wider than the widest screen. */
const REPEATS_PER_COPY = 2;
const row = Array.from({ length: REPEATS_PER_COPY }, () => disciplines).flat();

/**
 * Auto-scrolling strip under the home hero. The row is rendered twice and
 * slid left by half its width, so it loops without a jump. Pauses on hover;
 * with reduced motion it becomes a still, swipeable row.
 */
export function DisciplinesCarousel() {
  return (
    <section
      aria-labelledby="disciplines-heading"
      className="bg-cloud text-ink"
    >
      <Container className="flex flex-col gap-3 py-6 short:max-sm:gap-2 short:max-sm:py-4 lg:flex-row lg:items-center lg:gap-14 lg:py-8">
        <h2
          id="disciplines-heading"
          className="shrink-0 text-base leading-snug text-ink/70 short:max-sm:text-sm lg:max-w-56 lg:text-lg"
        >
          One standard for every stage of the transaction
        </h2>

        <div className="group/marquee relative min-w-0 flex-1 overflow-hidden mask-[linear-gradient(to_right,transparent,black_8%,black_92%,transparent)] motion-reduce:overflow-x-auto">
          <div className="flex w-max animate-marquee group-hover/marquee:[animation-play-state:paused] motion-reduce:animate-none">
            {[0, 1].map((copy) => (
              <ul
                key={copy}
                // The second copy only exists to make the loop seamless.
                aria-hidden={copy === 1 || undefined}
                className={`flex shrink-0 items-center gap-12 pr-12 ${copy === 1 ? "motion-reduce:hidden" : ""}`}
              >
                {row.map((item, index) => (
                  <li
                    key={`${item.label}-${index}`}
                    // Repeats inside a copy are decorative too.
                    aria-hidden={index >= disciplines.length || undefined}
                    className="flex items-center gap-2.5 font-display text-xl font-bold whitespace-nowrap text-ink/45 transition-colors hover:text-brand-dark"
                  >
                    <item.Icon
                      aria-hidden="true"
                      className="size-6"
                      strokeWidth={1.8}
                    />
                    {item.label}
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
