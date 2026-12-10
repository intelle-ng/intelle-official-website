import type { IconName } from "@/components/ui/Icon";

export interface NavItem {
  label: string;
  href: string;
}

export interface Pillar {
  title: string;
  icon: IconName;
  points: readonly string[];
}

export interface RoadmapPhase {
  phase: number;
  title: string;
  points: readonly string[];
}

export const company = {
  name: "Intelle Title & Escrow",
  shortName: "Intelle",
  url: "https://www.intelle.ng",
  displayUrl: "www.intelle.ng",
  /** Shown in the footer copyright line. Update each January. */
  copyrightYear: 2026,
  tagline:
    "Building the national standard for trusted property transactions in Nigeria",
  description:
    "Intelle Title & Escrow provides title verification, escrow, settlement, property data and rental services that make Nigerian property transactions verifiable, protected, and settled with confidence.",
  promise:
    "Every property transaction in Nigeria should be verifiable, protected, and settled with confidence.",
  motto:
    "One company, one record of truth, one standard for every Nigerian property transaction.",
  disciplines: [
    "Title Verification",
    "Escrow",
    "Settlement",
    "Property Data",
    "Rentals",
  ],
} as const;

export const primaryNav: readonly NavItem[] = [
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Rentals", href: "/rentals" },
  { label: "Platform", href: "/platform" },
  { label: "Partners", href: "/partners" },
];

export interface ContactDetails {
  email: string;
  /** Shown on the contact page only when set, e.g. "+234 801 234 5678". */
  phone?: string;
}

export const contactDetails: ContactDetails = {
  email: "hello@intelle.ng",
  // TODO(before launch): replace this placeholder with Intelle's real phone number.
  phone: "+234 000 000 0000",
};

export type SocialPlatform = "instagram" | "linkedin" | "x" | "facebook";

export interface SocialLink {
  platform: SocialPlatform;
  label: string;
  href: string;
}

// TODO(before launch): replace each placeholder URL with Intelle's real profile,
// e.g. "https://www.instagram.com/<handle>", and delete any platform you don't use.
export const socialLinks: readonly SocialLink[] = [
  {
    platform: "instagram",
    label: "Instagram",
    href: "https://www.instagram.com/",
  },
  {
    platform: "linkedin",
    label: "LinkedIn",
    href: "https://www.linkedin.com/",
  },
  { platform: "x", label: "X", href: "https://x.com/" },
  {
    platform: "facebook",
    label: "Facebook",
    href: "https://www.facebook.com/",
  },
];

/** Team inboxes that receive every contact-form enquiry and consultation booking. */
export const formRecipients: readonly string[] = [
  "hello@intelle.ng",
  "support@intelle.ng",
];

/** Digits-only `tel:` link for a display phone number, keeping a leading "+". */
export function telHref(phone: string): string {
  return `tel:${phone.replace(/(?!^\+)[^\d]/g, "")}`;
}

/** General enquiries: a free-form message. */
export const contactNav: NavItem = { label: "Contact us", href: "/contact" };

/** Scheduling a meeting with a specialist: its own page and form. */
export const bookingNav: NavItem = {
  label: "Book a consultation",
  href: "/book-consultation",
};

export const aboutParagraphs: readonly string[] = [
  "We provide trusted support for real estate and property development transactions, helping clients move forward with clarity, confidence, and security. Our services include title investigation support, due diligence facilitation, document custody and verification, escrow and settlement administration, and the secure holding of funds and documents pending agreed conditions in rentals, new development, and home sales.",
  "In development and existing homes, we coordinate conveyancing processes, verify milestones, monitor projects, support off-plan and completed property sales, file completed documentation with the appropriate state and financial agencies, and deliver accepted final documents to all relevant parties.",
  "For the rental market, we offer landlord and tenant verification, secure escrow services for rental caution fees, and standardized rental agreements across all states and the Federal Capital Territory.",
  "Through practical expertise, diligent administration, and technology-enabled solutions, we are committed to making property transactions more transparent, efficient, and dependable for everyone involved.",
];

export interface ApproachStep {
  title: string;
  detail: string;
}

/** How every transaction moves, summarised from the about text above. */
export const approach: readonly ApproachStep[] = [
  {
    title: "Verify",
    detail:
      "We investigate title and carry out due diligence before money moves.",
  },
  {
    title: "Protect",
    detail:
      "We hold funds and documents as a neutral party until agreed conditions are met.",
  },
  {
    title: "Settle",
    detail:
      "We coordinate the close, so every party is paid and every document delivered.",
  },
  {
    title: "Record",
    detail:
      "We file completed documents with the right agencies and keep the record of ownership.",
  },
];

export const vision: readonly string[] = [
  "Nigeria's leading Title & Escrow company",
  "The national standard for property transactions",
  "Offices in every Nigerian state",
  "Trust and transparency in real estate",
];

export const coreGoals: readonly Pillar[] = [
  {
    title: "Nationwide Presence",
    icon: "map",
    points: [
      "A state office in every state",
      "Local title expertise",
      "Regional transaction support",
    ],
  },
  {
    title: "Property Database",
    icon: "database",
    points: [
      "Ownership history repository",
      "Digitized property records",
      "State-level access controls",
    ],
  },
  {
    title: "Market Leadership",
    icon: "trophy",
    points: [
      "Title verification & escrow",
      "Transaction settlement",
      "Developer trust solutions",
    ],
  },
];

export const regulatory = {
  closing:
    "Reform is turning escrow from a differentiator into a requirement — we intend to define how it is done.",
  pillars: [
    {
      title: "Housing Reforms",
      icon: "landmark",
      points: [
        "Developer licensing",
        "Regulated escrow accounts",
        "Consumer protection mandates",
      ],
    },
    {
      title: "Compliance",
      icon: "clipboard",
      points: [
        "CAC registration",
        "KYC / AML procedures",
        "Internal controls & audit trails",
        "Professional indemnity insurance",
      ],
    },
    {
      title: "Industry Leadership",
      icon: "trophy",
      points: [
        "Early mover advantage",
        "Standards development",
        "Government engagement",
      ],
    },
  ] satisfies readonly Pillar[],
};

export const roadmap = {
  headline: "From Lagos and Abuja to all 36 states",
  /** Timeframe shown in the deck across the Foundation and Build phases. */
  initialWindow: "August 2026 – March 2027",
  phases: [
    {
      phase: 1,
      title: "Foundation",
      points: [
        "Incorporation",
        "Governmental relationships",
        "Banking relationships",
        "Attorney partnerships",
        "Agent relationships",
        "Framework development",
      ],
    },
    {
      phase: 2,
      title: "Build",
      points: [
        "Escrow platform",
        "Initial property database",
        "Developer onboarding",
        "Lagos & Abuja launch (Go Live)",
      ],
    },
    {
      phase: 3,
      title: "Scale",
      points: [
        "State expansion",
        "Multi-state operations",
        "National data integration",
        "Regulatory influence",
        "Market leadership",
      ],
    },
    {
      phase: 4,
      title: "Standard",
      points: [
        "Office in every state",
        "National title standards",
        "Largest property database",
        "De facto provider",
      ],
    },
  ] satisfies readonly RoadmapPhase[],
};
