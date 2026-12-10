import type { IconName } from "@/components/ui/Icon";

export interface PartnerType {
  title: string;
  icon: IconName;
  /** One-line promise shown under the title. */
  tagline: string;
  roles: readonly string[];
}

export interface PartnerStep {
  title: string;
  detail: string;
}

export const partners = {
  headline: "The network that makes it work",
  intro:
    "Trusted transactions need more than one firm. We work alongside the professionals who already shape Nigerian property, so every check, payment and document is handled by the right specialist.",
  /** What partners take on with us, drawn from the partner roles. */
  together: [
    "Title searches & conveyancing",
    "Registration & consent",
    "Escrow accounts & trustee services",
    "AML / KYC compliance",
    "Off-plan milestone management",
    "Site verification & certification",
  ],
  steps: [
    {
      title: "Connect",
      detail: "Tell us about your firm and the work you do.",
    },
    {
      title: "Align",
      detail: "Agree roles, standards and how we hand work over.",
    },
    {
      title: "Onboard",
      detail: "Complete verification and join the partner network.",
    },
    {
      title: "Transact",
      detail: "Work on live transactions with every step on record.",
    },
  ] satisfies readonly PartnerStep[],
  types: [
    {
      title: "Real Estate Attorneys",
      icon: "scale",
      tagline: "Clear title. Clean conveyancing.",
      roles: [
        "Title searches",
        "Conveyancing",
        "Registration & consent",
        "Legal due diligence",
        "Preferred partner network",
      ],
    },
    {
      title: "Banks",
      icon: "landmark",
      tagline: "Funds held right. Released right.",
      roles: [
        "Escrow accounts",
        "Trustee services",
        "Dual authorization",
        "AML / KYC compliance",
        "Transaction infrastructure",
      ],
    },
    {
      title: "Property Developers",
      icon: "building",
      tagline: "Buyer confidence, built in.",
      roles: [
        "Off-plan projects",
        "Milestone management",
        "Consumer confidence programmes",
      ],
    },
    {
      title: "Surveyors & Engineers",
      icon: "ruler",
      tagline: "Every milestone, verified on site.",
      roles: [
        "Site verification",
        "Milestone certification",
        "Project monitoring",
      ],
    },
  ] satisfies readonly PartnerType[],
};
