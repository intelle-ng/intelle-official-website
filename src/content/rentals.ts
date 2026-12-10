import type { Pillar } from "@/content/company";

export type RentalFact = {
  value: string;
  label: string;
};

export type RentalArea = {
  title: string;
  detail: string;
  icon: "verify" | "escrow" | "agreement" | "renewal";
};

export const rentals = {
  headline: "Transformation & standardization of a system",
  intro:
    "Renting in Nigeria should not depend on trust alone. We verify landlords and tenants, hold caution fees in escrow, and bring one standard rental agreement to every state and the Federal Capital Territory.",
  /** Facts about the rental service itself, shown as large figures. */
  facts: [
    { value: "36 + FCT", label: "States covered by one agreement" },
    { value: "1", label: "Standard rental agreement" },
    { value: "90/60/30", label: "Day renewal notices" },
    { value: "NIPOST", label: "Standardised addresses" },
  ] satisfies readonly RentalFact[],
  areas: [
    {
      title: "Verified parties",
      detail:
        "Landlords and tenants are verified before a lease is signed, so both sides know who they are dealing with.",
      icon: "verify",
    },
    {
      title: "Caution fees in escrow",
      detail:
        "Deposits are held by a neutral party and released under the terms both sides agreed to.",
      icon: "escrow",
    },
    {
      title: "Standard agreements",
      detail:
        "One standard rental agreement across every state and the FCT, kept in a statewide contract repository.",
      icon: "agreement",
    },
    {
      title: "Lease records & renewals",
      detail:
        "Lease expiry information and 90, 60 and 30-day renewal notices, so no one is caught off guard.",
      icon: "renewal",
    },
  ] satisfies readonly RentalArea[],
  groups: [
    {
      title: "Landlords",
      icon: "house",
      points: [
        "Comparable pricing for your area",
        "Access to potential tenants",
        "Tenant retention incentives",
        "Tenant deposits held in escrow",
      ],
    },
    {
      title: "Tenants",
      icon: "users",
      points: [
        "Area comparables before you commit",
        "Available units matching your criteria",
        "Advice on deposit dispensation agreements",
        "Current landlord offers",
        "Moving company information",
        "Membership services",
        "Rent-to-own services",
        "Home purchasing and ownership guidance",
      ],
    },
    {
      title: "Shared Services",
      icon: "monitor",
      points: [
        "Standard rental documents",
        "Statewide contract repository",
        "Standardized addresses using NIPOST",
        "Customized unit information",
        "Lease expiration information",
        "90 / 60 / 30-day renewal notices",
      ],
    },
  ] satisfies readonly Pillar[],
};
