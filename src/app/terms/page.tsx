import type { Metadata } from "next";
import { LegalPage } from "@/components/legal/LegalPage";
import { privacyNav, termsOfUse } from "@/content/legal";

export const metadata: Metadata = {
  title: termsOfUse.title,
  description:
    "The terms that govern your use of the Intelle Title & Escrow website.",
};

export default function TermsPage() {
  return <LegalPage document={termsOfUse} related={privacyNav} />;
}
