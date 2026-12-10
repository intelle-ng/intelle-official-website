import { company, roadmap } from "@/content/company";
import { rentals } from "@/content/rentals";

export interface Faq {
  question: string;
  answer: string;
}

/** Answers drawn from the site's existing service, roadmap and rentals copy. */
export const faqs: readonly Faq[] = [
  {
    question: "What does Intelle do?",
    answer: company.description,
  },
  {
    question: "How does escrow protect my money?",
    answer:
      "Payments sit in a regulated escrow account with dual authorisation through our partner banks. They are released only when agreed conditions are met, such as construction milestones certified on site by independent surveyors and engineers.",
  },
  {
    question: "Who do you work with?",
    answer:
      "Buyers, sellers, developers, landlords and tenants, alongside the real estate attorneys, banks, surveyors and engineers who make each transaction work.",
  },
  {
    question: "Where do you operate?",
    answer: `We are launching in Lagos and Abuja first. Our roadmap goes ${roadmap.headline.charAt(0).toLowerCase()}${roadmap.headline.slice(1)}, with an office in every Nigerian state.`,
  },
  {
    question: "Do you handle rentals?",
    answer: rentals.intro,
  },
  {
    question: "How do I get started?",
    answer:
      "Book a free consultation or send us a message. A specialist will talk through your transaction and the next steps with you.",
  },
];
