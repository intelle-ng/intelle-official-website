import type { Pillar } from "@/content/company";

export interface DatabaseFeature {
  title: string;
  detail: string;
}

export const platform = {
  headline: "Three systems, one source of truth",
  closing:
    "Every service line runs on shared, auditable data — one platform, one record of truth.",
  systems: [
    {
      title: "Property Database",
      icon: "database",
      points: [
        "Ownership history",
        "Transaction records",
        "Search tools",
        "State access permissions",
      ],
    },
    {
      title: "Escrow Management",
      icon: "shield",
      points: [
        "Fund tracking",
        "Milestone approvals",
        "Release authorization",
        "Reporting dashboards",
      ],
    },
    {
      title: "Client Portal",
      icon: "monitor",
      points: [
        "Transaction status",
        "Document access",
        "Escrow balances",
        "Verification reports",
      ],
    },
  ] satisfies readonly Pillar[],
};

export const database = {
  headline: "The asset that compounds",
  features: [
    {
      title: "Ownership history repository",
      detail: "A single, verifiable chain of title for every property.",
    },
    {
      title: "Records digitization",
      detail: "Paper registries converted into searchable digital records.",
    },
    {
      title: "State-level access controls",
      detail: "Each state governs its own residential property data.",
    },
    {
      title: "Cross-state read access",
      detail: "Non-residential data is readable nationwide, read-only.",
    },
  ] satisfies readonly DatabaseFeature[],
};
