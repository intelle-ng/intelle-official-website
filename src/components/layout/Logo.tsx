import Image from "next/image";
import Link from "next/link";
import { company } from "@/content/company";

/** Brand logo files in /public, named by the background they sit on. */
const logos = {
  /** White lettering with the red mark, for dark backgrounds. */
  onDark: "/intelle-logo-light.svg",
  /** Black lettering with the red mark, for light backgrounds. */
  onLight: "/intelle-logo-dark.svg",
} as const;

// Intrinsic size of the SVG artwork (viewBox 0 0 730 207).
const LOGO_WIDTH = 730;
const LOGO_HEIGHT = 207;

type Props = {
  className?: string;
  background?: keyof typeof logos;
  /** Set for the above-the-fold header logo so it loads first. */
  isPriority?: boolean;
};

export function Logo({ className = "h-9 w-auto", background = "onDark", isPriority = false }: Props) {
  return (
    <Link href="/" aria-label={`${company.name} home`} className="inline-flex">
      <Image
        src={logos[background]}
        alt=""
        width={LOGO_WIDTH}
        height={LOGO_HEIGHT}
        priority={isPriority}
        className={className}
      />
    </Link>
  );
}
