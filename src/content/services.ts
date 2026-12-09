import type { IconName } from "@/components/ui/Icon";

export interface ServiceLine {
  id: "escrow" | "title" | "settlement";
  title: string;
  icon: IconName;
  /** One-line promise shown under the title on the services page. */
  tagline: string;
  summary: string;
  /** Longer version of `summary` for the services page; falls back to `summary`. */
  description?: string;
  points: readonly string[];
  /** Who the service is for. */
  audience: readonly string[];
}

export interface Fee {
  title: string;
  basis: string;
}

export interface ProcessStep {
  title: string;
  detail: string;
}

export interface Audience {
  title: string;
  icon: IconName;
  detail: string;
}

export const serviceLines: readonly ServiceLine[] = [
  {
    id: "escrow",
    title: "Escrow Services",
    icon: "shield",
    tagline: "Your money moves only when the work is done.",
    audience: ["Off-plan buyers", "Home buyers", "Sellers", "Developers"],
    summary:
      "Funds are held securely and released only when agreed conditions and verified milestones are met.",
    description:
      "Your payments are held in a regulated escrow account with our partner banks, protected by dual authorization and full KYC and AML checks. For off-plan purchases, independent surveyors and engineers verify each construction milestone on site, and funds are released only against certified progress and the conditions everyone agreed. Buyers never pay for work they cannot see, and sellers and developers know the money is there.",
    points: [
      "Off-plan development escrow",
      "Milestone-based fund releases",
      "Buyer protection",
      "Seller confidence",
      "Secure fund custody",
    ],
  },
  {
    id: "title",
    title: "Title Services",
    icon: "fileSearch",
    tagline: "Verified title. No surprises at closing.",
    audience: ["Buyers", "Sellers", "Developers"],
    summary:
      "Know exactly what you are buying, with investigated title and verified ownership and documents.",
    description:
      "Before you commit a single naira, our partner real estate attorneys investigate the title, confirm who truly owns the property and verify every document in its history. We carry out the legal due diligence, handle registration and consent, and support the conveyancing, so you know exactly what you are buying and can proceed with confidence.",
    points: [
      "Title investigations",
      "Due diligence",
      "Ownership verification",
      "Document verification",
      "Conveyancing support",
    ],
  },
  {
    id: "settlement",
    title: "Settlement Services",
    icon: "handshake",
    tagline: "Every party paid. Every document delivered.",
    audience: ["Buyers", "Sellers", "Developers", "Landlords"],
    summary:
      "We coordinate the close, so every party is paid and every document reaches the right hands.",
    description:
      "As a neutral party, we manage the transaction from agreement to completion. We coordinate the closing with buyers, sellers, attorneys and banks, disburse funds to the right people once every condition is met, and keep original documents safely in our custody. Completed documentation is filed with the appropriate state and financial agencies, and the accepted final documents are delivered to every party.",
    points: [
      "Closing coordination",
      "Transaction management",
      "Fund disbursement",
      "Document custody",
    ],
  },
];

/** How a milestone-based escrow moves from deposit to completion. */
export const escrowProcess: readonly ProcessStep[] = [
  {
    title: "Title verified",
    detail:
      "Title investigation and due diligence confirm ownership before money moves.",
  },
  {
    title: "Funds held in escrow",
    detail:
      "Payments sit in a regulated escrow account with dual authorization through our partner banks.",
  },
  {
    title: "Milestones certified",
    detail:
      "Independent surveyors and engineers verify each construction milestone on site.",
  },
  {
    title: "Release & settlement",
    detail:
      "Funds are released against certified milestones, and completed documents are filed and delivered to every party.",
  },
];

export const audiences: readonly Audience[] = [
  {
    title: "Buyers",
    icon: "key",
    detail: "Buy off-plan or completed homes knowing your money is protected.",
  },
  {
    title: "Sellers",
    icon: "badge",
    detail:
      "Close with confidence, with funds and documents held by a neutral party.",
  },
  {
    title: "Developers",
    icon: "building",
    detail: "Earn buyer trust with milestone escrow and compliance support.",
  },
  {
    title: "Landlords & tenants",
    icon: "house",
    detail:
      "Verified parties, standard agreements and caution fees held in escrow.",
  },
];

export const fees: readonly Fee[] = [
  { title: "Escrow Fees", basis: "Charged on funds held through development" },
  { title: "Settlement Fees", basis: "Per closed transaction" },
  {
    title: "Title Investigation Fees",
    basis: "Per search and due diligence report",
  },
  { title: "Document Custody Fees", basis: "Safekeeping of originals" },
  {
    title: "Milestone Verification Fees",
    basis: "Per certified construction milestone",
  },
  {
    title: "Subscription Database Access",
    basis: "Recurring access for partners",
  },
  {
    title: "Developer Compliance Services",
    basis: "Advisory and licensing support",
  },
];
