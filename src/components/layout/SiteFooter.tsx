import Link from "next/link";
import { Logo } from "@/components/layout/Logo";
import { ContourLines } from "@/components/ui/ContourLines";
import { SocialLinks } from "@/components/ui/SocialLinks";
import {
  bookingNav,
  company,
  contactNav,
  primaryNav,
  socialLinks,
  type NavItem,
} from "@/content/company";
import { policiesNav } from "@/content/legal";
import { serviceLines } from "@/content/services";

type FooterColumn = { title: string; links: readonly NavItem[] };

const columns: readonly FooterColumn[] = [
  { title: "Explore", links: primaryNav },
  {
    title: "Services",
    links: [
      ...serviceLines.map((line) => ({
        label: line.title,
        href: `/services#${line.id}`,
      })),
      { label: "Rental Services", href: "/rentals" },
    ],
  },
  { title: "Get in touch", links: [bookingNav, contactNav] },
  { title: "Policies", links: policiesNav },
];

export function SiteFooter() {
  return (
    <footer className="bg-paper p-3 pt-0 sm:p-4 sm:pt-0">
      <div className="relative isolate overflow-hidden rounded-[1.75rem] bg-surface sm:rounded-[2.25rem]">
        <ContourLines />

        <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-14">
          <div className="flex flex-col gap-12 py-16 sm:py-20 lg:flex-row lg:items-start lg:justify-between">
            <div>
              <Logo className="h-10 w-auto" />
              <p className="mt-6 max-w-xs text-lg leading-relaxed text-paper/70">
                {company.promise}
              </p>
              {socialLinks.length > 0 && (
                <SocialLinks
                  links={socialLinks}
                  variant="outline"
                  className="mt-7"
                />
              )}
            </div>

            {/* Link columns: compact and pushed to the right on large screens. */}
            <div className="grid grid-cols-2 gap-x-8 gap-y-10 sm:grid-cols-4 lg:flex lg:gap-x-14">
              {columns.map((column) => (
                <nav key={column.title} aria-label={column.title}>
                  <h2 className="text-xs font-bold tracking-[0.2em] text-brand uppercase">
                    {column.title}
                  </h2>
                  <ul className="mt-4 space-y-2.5">
                    {column.links.map((item) => (
                      <li key={item.href}>
                        <Link
                          href={item.href}
                          className="text-[0.95rem] whitespace-nowrap text-paper/80 transition-colors hover:text-white hover:underline hover:decoration-brand hover:underline-offset-4"
                        >
                          {item.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </nav>
              ))}
            </div>
          </div>

          <div className="border-t border-white/10 py-7 text-center text-sm text-muted">
            <p>
              © {company.copyrightYear} {company.shortName}. All rights
              reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
