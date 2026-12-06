import type { IconName } from "@/components/ui/Icon";

export interface PartnerType {
  title: string;
  icon: IconName;
  roles: readonly string[];
}

export const partners = {
  headline: "The network that makes it work",
  intro:
    "Trusted transactions need more than one firm. We work alongside the professionals who already shape Nigerian property, so every check, payment and document is handled by the right specialist.",
  types: [
    {
      title: "Real Estate Attorneys",
      icon: "scale",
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
      roles: [
        "Off-plan projects",
        "Milestone management",
        "Consumer confidence programmes",
      ],
    },
    {
      title: "Surveyors & Engineers",
      icon: "ruler",
      roles: [
        "Site verification",
        "Milestone certification",
        "Project monitoring",
      ],
    },
  ] satisfies readonly PartnerType[],
};
