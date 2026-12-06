import type { Metadata } from "next";
import { Mail, Phone, type LucideIcon } from "lucide-react";
import handshake from "@/assets/images/partners-handshake.jpg";
import { EnquiryForm } from "@/app/contact/EnquiryForm";
import { CtaBand } from "@/components/sections/CtaBand";
import { PageHero } from "@/components/sections/PageHero";
import { Container } from "@/components/ui/Container";
import { SocialLinks } from "@/components/ui/SocialLinks";
import { bookingNav, contactDetails, socialLinks, telHref } from "@/content/company";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Talk to Intelle Title & Escrow about escrow, title investigation, settlement, rental services or partnerships.",
};

type DirectLine = { label: string; value: string; href: string; Icon: LucideIcon };

/** Email always; phone whenever it's set in content/company.ts. */
const directLines: readonly DirectLine[] = [
  {
    label: "Email",
    value: contactDetails.email,
    href: `mailto:${contactDetails.email}`,
    Icon: Mail,
  },
  ...(contactDetails.phone
    ? [{ label: "Phone", value: contactDetails.phone, href: telHref(contactDetails.phone), Icon: Phone }]
    : []),
];

export default function ContactPage() {
  return (
    <>
      <PageHero
        title="Talk to our team"
        intro="Tell us about the property and the transaction. We'll come back to you with how we can make it verifiable, protected, and settled with confidence."
        image={handshake}
        imagePosition="center 28%"
      />

      <section aria-label="Enquiry form" className="bg-cloud py-20 text-ink sm:py-28">
        <Container className="grid gap-14 lg:grid-cols-[1fr_1.6fr]">
          <aside>
            <h2 className="font-display text-3xl font-bold">Reach us directly</h2>
            <span aria-hidden="true" className="mt-4 block h-1.5 w-20 bg-brand" />
            <ul className="mt-7 space-y-3">
              {directLines.map(({ label, value, href, Icon }) => (
                <li key={label}>
                  <a
                    href={href}
                    className="group flex items-center gap-4 rounded-sm border border-ink/10 bg-white p-4 transition-colors hover:border-brand"
                  >
                    <span
                      aria-hidden="true"
                      className="inline-flex size-11 shrink-0 items-center justify-center rounded-full bg-ink text-white transition-colors group-hover:bg-brand-strong"
                    >
                      <Icon className="size-5" strokeWidth={1.8} />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-sm text-ink/60">{label}</span>
                      <span className="block truncate font-bold text-ink">{value}</span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>

            {socialLinks.length > 0 && (
              <div className="mt-7">
                <h3 className="text-sm font-bold tracking-[0.2em] text-ink/60 uppercase">
                  Follow us
                </h3>
                <SocialLinks links={socialLinks} className="mt-3" />
              </div>
            )}
          </aside>
          <div className="border border-ink/10 bg-white/60 p-6 shadow-sm sm:p-10">
            <EnquiryForm />
          </div>
        </Container>
      </section>

      <CtaBand
        subtitle="Book a free consultation with a specialist and leave with a clear plan for title, escrow and settlement."
        primary={{ label: "Book a free consultation", href: bookingNav.href }}
        secondary={{ label: "Explore our services", href: "/services" }}
      />
    </>
  );
}
