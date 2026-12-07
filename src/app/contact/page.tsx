import type { Metadata } from "next";
import { Mail, MessageSquare, Phone, type LucideIcon } from "lucide-react";
import contactHero from "@/assets/images/contact-hero.jpg";
import { EnquiryForm } from "@/app/contact/EnquiryForm";
import { CallToAction } from "@/components/cta/CallToAction";
import { PageHero } from "@/components/sections/PageHero";
import { Container } from "@/components/ui/Container";
import { ContourLines } from "@/components/ui/ContourLines";
import { PillLink } from "@/components/ui/PillLink";
import { SocialLinks } from "@/components/ui/SocialLinks";
import {
  bookingNav,
  contactDetails,
  socialLinks,
  telHref,
} from "@/content/company";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Talk to Intelle Title & Escrow about escrow, title investigation, settlement, rental services or partnerships.",
};

type DirectLine = {
  label: string;
  value: string;
  href: string;
  Icon: LucideIcon;
};

/** Email always; phone whenever it's set in content/company.ts. */
const directLines: readonly DirectLine[] = [
  {
    label: "Email",
    value: contactDetails.email,
    href: `mailto:${contactDetails.email}`,
    Icon: Mail,
  },
  ...(contactDetails.phone
    ? [
        {
          label: "Phone",
          value: contactDetails.phone,
          href: telHref(contactDetails.phone),
          Icon: Phone,
        },
      ]
    : []),
];

export default function ContactPage() {
  return (
    <>
      <PageHero
        label="Contact"
        title="Talk to our team."
        intro="Tell us about the property and the transaction. We'll come back to you with how we can make it verifiable, protected, and settled with confidence."
        image={contactHero}
        imagePosition="68% 22%"
      />

      <section
        aria-label="Get in touch"
        className="bg-paper py-16 text-ink sm:py-24"
      >
        <Container className="grid grid-cols-1 items-start gap-6 lg:grid-cols-[1.65fr_1fr]">
          {/* Enquiry form */}
          <div className="rounded-[1.75rem] bg-cloud p-6 sm:rounded-[2.25rem] sm:p-10 lg:p-14">
            <p className="inline-flex items-center gap-2.5 rounded-full border border-ink/10 bg-white py-1.5 pr-5 pl-1.5 text-xs font-bold tracking-[0.2em] uppercase sm:text-sm">
              <span className="inline-flex size-7 items-center justify-center rounded-full bg-brand-strong text-white">
                <MessageSquare
                  aria-hidden="true"
                  className="size-3.5"
                  strokeWidth={2.2}
                />
              </span>
              Send a message
            </p>
            <h2 className="mt-7 font-display text-4xl leading-[1.05] font-light tracking-tight sm:text-5xl lg:text-6xl">
              How can we <span className="text-brand-dark">help?</span>
            </h2>
            <div className="mt-10">
              <EnquiryForm />
            </div>
          </div>

          <aside className="space-y-6 lg:sticky lg:top-28">
            {/* Booking prompt */}
            <div className="relative isolate overflow-hidden rounded-[1.75rem] bg-surface p-8 text-white sm:rounded-[2.25rem] sm:p-10">
              <ContourLines />
              <h2 className="font-display text-3xl font-medium tracking-tight sm:text-4xl">
                Prefer to talk directly?
              </h2>
              <p className="mt-4 text-lg leading-relaxed text-paper/75">
                Book a free consultation with an Intelle title &amp; escrow
                specialist.
              </p>
              <div className="mt-8">
                <PillLink href={bookingNav.href}>
                  Book a free consultation
                </PillLink>
              </div>
            </div>

            {/* Direct details */}
            <div className="rounded-[1.75rem] border border-ink/10 bg-white px-6 py-2 sm:rounded-[2.25rem] sm:px-8">
              <ul className="divide-y divide-ink/10">
                {directLines.map(({ label, value, href, Icon }) => (
                  <li key={label}>
                    <a
                      href={href}
                      className="group flex items-center gap-5 py-6"
                    >
                      <span
                        aria-hidden="true"
                        className="inline-flex size-14 shrink-0 items-center justify-center rounded-2xl bg-brand/10 text-brand-dark transition-colors group-hover:bg-brand-strong group-hover:text-white"
                      >
                        <Icon className="size-5" strokeWidth={1.8} />
                      </span>
                      <span className="min-w-0">
                        <span className="block text-sm font-bold tracking-[0.15em] text-ink/60 uppercase">
                          {label}
                        </span>
                        <span className="mt-1 block truncate text-lg text-ink group-hover:text-brand-dark">
                          {value}
                        </span>
                      </span>
                    </a>
                  </li>
                ))}
                {socialLinks.length > 0 && (
                  <li className="py-6">
                    <h3 className="text-sm font-bold tracking-[0.15em] text-ink/60 uppercase">
                      Follow us
                    </h3>
                    <SocialLinks links={socialLinks} className="mt-4" />
                  </li>
                )}
              </ul>
            </div>
          </aside>
        </Container>
      </section>

      <CallToAction
        subtitle="Book a free consultation with a specialist."
        primary={{ label: "Book a free consultation", href: bookingNav.href }}
        secondary={{ label: "Explore our services", href: "/services" }}
      />
    </>
  );
}
