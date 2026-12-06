import type { Pillar } from "@/content/company";

export const rentals = {
  headline: "Transformation & standardization of a system",
  intro:
    "Renting in Nigeria should not depend on trust alone. We verify landlords and tenants, hold caution fees in escrow, and bring one standard rental agreement to every state and the Federal Capital Territory.",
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
