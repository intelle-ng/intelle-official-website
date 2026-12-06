"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { Logo } from "@/components/layout/Logo";
import { headerActions, headerNav } from "@/content/company";

function isActive(pathname: string, href: string): boolean {
  return pathname === href || pathname.startsWith(`${href}/`);
}

const secondaryButton =
  "items-center justify-center rounded-lg border border-white/20 bg-white/5 px-4 py-2.5 text-sm font-bold text-paper transition-colors hover:border-white/40 hover:bg-white/10";
const primaryButton =
  "items-center justify-center rounded-lg bg-brand-strong px-4 py-2.5 text-sm font-bold text-white transition-colors hover:bg-brand-dark";

/**
 * Floating, frosted-glass navigation bar. It is fixed over the page, so page
 * heroes reserve space for it at the top (see PageHero and HomeHero).
 */
export function SiteHeader() {
  const pathname = usePathname();
  const [openFor, setOpenFor] = useState<string | null>(null);
  // The menu closes itself on navigation because it is keyed to the path it was opened on.
  const isMenuOpen = openFor === pathname;

  return (
    <header className="fixed inset-x-0 top-3 z-50 px-3 sm:top-4 sm:px-5">
      <div
        className={`mx-auto max-w-7xl rounded-xl border border-white/10 ${isMenuOpen ? "bg-ink/95" : "bg-ink/65"} shadow-[0_12px_40px_-12px_rgba(0,0,0,0.6)] backdrop-blur-xl backdrop-saturate-150 transition-colors`}
      >
        <div className="flex h-16 items-center justify-between gap-4 pr-2.5 pl-5 sm:h-17 sm:pr-3 sm:pl-6">
          <Logo className="h-7 w-auto sm:h-8" isPriority />

          <nav aria-label="Main navigation" className="hidden lg:block">
            <ul className="flex items-center gap-1">
              {headerNav.map((item) => {
                const active = isActive(pathname, item.href);
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      aria-current={active ? "page" : undefined}
                      className={`relative inline-flex rounded-lg px-4 py-2 text-[0.95rem] font-bold transition-colors ${active ? "text-white" : "text-paper/75 hover:text-white"}`}
                    >
                      {item.label}
                      <span
                        aria-hidden="true"
                        className={`absolute bottom-0.5 left-1/2 h-0.5 w-4 -translate-x-1/2 rounded-full bg-brand transition-transform duration-300 ${active ? "scale-x-100" : "scale-x-0"}`}
                      />
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="flex items-center gap-2.5">
            <Link
              href={headerActions.secondary.href}
              className={`${secondaryButton} hidden xl:inline-flex`}
            >
              {headerActions.secondary.label}
            </Link>
            <Link
              href={headerActions.primary.href}
              className={`${primaryButton} hidden sm:inline-flex`}
            >
              {headerActions.primary.label}
            </Link>
            <button
              type="button"
              className="inline-flex size-11 items-center justify-center rounded-lg border border-white/15 text-paper transition-colors hover:bg-white/10 lg:hidden"
              aria-expanded={isMenuOpen}
              aria-controls="mobile-menu"
              aria-label={isMenuOpen ? "Close menu" : "Open menu"}
              onClick={() => setOpenFor(isMenuOpen ? null : pathname)}
            >
              {isMenuOpen ? (
                <X aria-hidden="true" className="size-5" />
              ) : (
                <Menu aria-hidden="true" className="size-5" />
              )}
            </button>
          </div>
        </div>

        {isMenuOpen && (
          <nav
            id="mobile-menu"
            aria-label="Mobile navigation"
            className="border-t border-white/10 px-5 pt-2 pb-5 lg:hidden"
          >
            <ul>
              {headerNav.map((item) => {
                const active = isActive(pathname, item.href);
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      aria-current={active ? "page" : undefined}
                      className={`block border-b border-white/10 py-3.5 font-display text-xl ${active ? "text-brand" : "text-paper"}`}
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
            <div className="mt-5 grid gap-2.5 sm:grid-cols-2">
              <Link href={headerActions.secondary.href} className={`${secondaryButton} flex py-3`}>
                {headerActions.secondary.label}
              </Link>
              <Link href={headerActions.primary.href} className={`${primaryButton} flex py-3`}>
                {headerActions.primary.label}
              </Link>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}
