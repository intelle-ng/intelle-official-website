export interface DatabaseFeature {
  title: string;
  detail: string;
}

export interface PlatformSystem {
  /** Short tag shown in the card's corner pill. */
  tag: string;
  /** Small uppercase line above the title. */
  eyebrow: string;
  title: string;
  summary: string;
  points: readonly string[];
}

export const platform = {
  headline: "Three systems, one source of truth",
  closing:
    "Every service line runs on shared, auditable data — one platform, one record of truth.",
  systems: [
    {
      tag: "Database",
      eyebrow: "Ownership & search",
      title: "Property Database",
      summary:
        "Verified ownership history and transaction records, searchable within each state's access permissions.",
      points: [
        "Ownership history",
        "Transaction records",
        "Search tools",
        "State access permissions",
      ],
    },
    {
      tag: "Escrow",
      eyebrow: "Funds & milestones",
      title: "Escrow Management",
      summary:
        "Every naira tracked from deposit to release, with milestone approvals and authorised releases on record.",
      points: [
        "Fund tracking",
        "Milestone approvals",
        "Release authorization",
        "Reporting dashboards",
      ],
    },
    {
      tag: "Portal",
      eyebrow: "Clients & partners",
      title: "Client Portal",
      summary:
        "One place for clients to follow their transaction, open documents and check escrow balances.",
      points: [
        "Transaction status",
        "Document access",
        "Escrow balances",
        "Verification reports",
      ],
    },
  ] satisfies readonly PlatformSystem[],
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
