import Link from "next/link";
import { Logo } from "@/components/layout/Logo";
import { bookingNav, company, contactNav, primaryNav } from "@/content/company";
import { serviceLines } from "@/content/services";

export function SiteFooter() {
  return (
    <footer className="border-t-4 border-brand bg-ink">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 sm:px-8 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <Logo className="h-10 w-auto" />
          <p className="mt-6 max-w-sm font-display text-lg leading-relaxed text-paper/90">
            {company.promise}
          </p>
          <p className="mt-6 text-sm tracking-[0.18em] text-brand uppercase">
            {company.disciplines.join(" · ")}
          </p>
        </div>

        <nav aria-label="Company">
          <h2 className="text-sm font-bold tracking-[0.2em] text-muted uppercase">
            Company
          </h2>
          <ul className="mt-5 space-y-3">
            {[...primaryNav, bookingNav, contactNav].map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="text-paper/85 transition-colors hover:text-brand"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Services">
          <h2 className="text-sm font-bold tracking-[0.2em] text-muted uppercase">
            Services
          </h2>
          <ul className="mt-5 space-y-3">
            {serviceLines.map((line) => (
              <li key={line.id}>
                <Link
                  href={`/services#${line.id}`}
                  className="text-paper/85 transition-colors hover:text-brand"
                >
                  {line.title}
                </Link>
              </li>
            ))}
            <li>
              <Link
                href="/rentals"
                className="text-paper/85 transition-colors hover:text-brand"
              >
                Rental Services
              </Link>
            </li>
          </ul>
        </nav>
      </div>

      <div className="border-t border-line">
        <div className="mx-auto max-w-7xl px-5 py-6 text-center text-sm text-muted sm:px-8">
          <p>
            © {company.copyrightYear} {company.shortName}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
