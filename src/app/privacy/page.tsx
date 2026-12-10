import type { Metadata } from "next";
import { LegalPage } from "@/components/legal/LegalPage";
import { privacyPolicy, termsNav } from "@/content/legal";

export const metadata: Metadata = {
  title: privacyPolicy.title,
  description:
    "How Intelle Title & Escrow collects, uses and protects the personal information you share through our website.",
};

export default function PrivacyPage() {
  return <LegalPage document={privacyPolicy} related={termsNav} />;
}
