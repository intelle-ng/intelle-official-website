import type { IconName } from "@/components/ui/Icon";

export interface ServiceLine {
  id: "escrow" | "title" | "settlement";
  title: string;
  icon: IconName;
  summary: string;
  points: readonly string[];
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
    summary:
      "Funds are held securely and released only when agreed conditions and verified milestones are met.",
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
    summary:
      "Know exactly what you are buying, with investigated title and verified ownership and documents.",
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
    summary:
      "We coordinate the close, so every party is paid and every document reaches the right hands.",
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
    detail: "Close with confidence, with funds and documents held by a neutral party.",
  },
  {
    title: "Developers",
    icon: "building",
    detail: "Earn buyer trust with milestone escrow and compliance support.",
  },
  {
    title: "Landlords & tenants",
    icon: "house",
    detail: "Verified parties, standard agreements and caution fees held in escrow.",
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
