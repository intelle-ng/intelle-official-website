import { company, contactDetails, type NavItem } from "@/content/company";

/*
 * TODO(before launch): have a Nigerian lawyer review both documents. They
 * describe how this website actually works today (the two forms, Cloudflare
 * Turnstile, no analytics or tracking cookies); update them whenever that
 * changes, and bump `legalLastUpdated`.
 */

export const termsNav: NavItem = { label: "Terms of Use", href: "/terms" };
export const privacyNav: NavItem = {
  label: "Privacy Policy",
  href: "/privacy",
};
export const policiesNav: readonly NavItem[] = [termsNav, privacyNav];

/** Shown at the top of both documents. */
export const legalLastUpdated = "10 December 2026";

/** A paragraph, or a bulleted list. */
export type LegalBlock = string | { list: readonly string[] };

export interface LegalSection {
  /** Anchor for the table of contents, e.g. "your-rights". */
  id: string;
  title: string;
  body: readonly LegalBlock[];
}

export interface LegalDocument {
  title: string;
  intro: string;
  sections: readonly LegalSection[];
}

const { name, url, displayUrl } = company;
const email = contactDetails.email;

export const privacyPolicy: LegalDocument = {
  title: "Privacy Policy",
  intro: `This policy explains what personal information ${name} ("Intelle", "we", "us") collects through ${displayUrl}, how we use it, and the choices and rights you have. We process personal data in line with the Nigeria Data Protection Act 2023.`,
  sections: [
    {
      id: "who-we-are",
      title: "Who we are",
      body: [
        `${name} provides title verification, escrow, settlement, property data and rental services in Nigeria. We are the controller of the personal information described in this policy.`,
        `If you have any questions about this policy or your information, email us at ${email}.`,
      ],
    },
    {
      id: "what-we-collect",
      title: "Information we collect",
      body: [
        "We only collect information you choose to give us, and the limited technical information needed to run and protect the website.",
        {
          list: [
            "Contact form: your name, email address, phone number (optional), the topic of your enquiry and your message.",
            "Consultation booking form: your name, email address, phone number, the topic you'd like to discuss, how you'd like to meet, your preferred date and time, and any notes you add.",
            "Technical information: your IP address and basic browser and device information, which our hosting provider and our spam-protection service process when you visit or submit a form.",
          ],
        },
        "Please don't send us sensitive information, such as identity numbers or bank details, through the website forms. We will ask for what we need through a secure channel if you go ahead with a transaction.",
      ],
    },
    {
      id: "how-we-use",
      title: "How we use your information",
      body: [
        {
          list: [
            "To reply to your enquiry and arrange the consultation you ask for.",
            "To understand your transaction and recommend the right service.",
            "To keep the website secure and to stop spam and automated abuse.",
            "To meet our legal and regulatory obligations.",
          ],
        },
        "We do not sell your personal information, and we do not use it for advertising.",
      ],
    },
    {
      id: "legal-basis",
      title: "Our legal basis",
      body: [
        "We process your information because you have asked us to contact you or to take steps before entering into an agreement with you, because we have a legitimate interest in running and securing our website, or because the law requires it. Where we rely on your consent, you can withdraw it at any time.",
      ],
    },
    {
      id: "sharing",
      title: "Who we share it with",
      body: [
        "We share your information only with service providers who help us run the website and respond to you, and only as far as they need it:",
        {
          list: [
            "Our website hosting provider, which serves the site and keeps standard server logs.",
            "Cloudflare, whose Turnstile service checks that form submissions come from a person rather than a bot. Cloudflare processes your IP address and browser information for this check.",
            "Resend, the email service that delivers your form submissions to our team's inboxes.",
            "The secure systems our team uses to manage enquiries and bookings.",
          ],
        },
        "If you go ahead with a transaction, we may share relevant details with the partners involved in it, such as attorneys, partner banks, surveyors and engineers, under a separate agreement with you. We may also disclose information where the law requires it.",
        "Some of these providers may process data outside Nigeria. Where they do, we rely on the safeguards permitted by the Nigeria Data Protection Act.",
      ],
    },
    {
      id: "cookies",
      title: "Cookies",
      body: [
        "This website does not use advertising or analytics cookies, and it does not track you across other websites. Cloudflare Turnstile may use strictly necessary browser storage while it checks a form submission.",
      ],
    },
    {
      id: "retention",
      title: "How long we keep it",
      body: [
        "We keep enquiry and booking details only as long as we need them to respond to you and follow up, and for any longer period required by law or regulation. If you become a client, your information is then kept under the terms of your client agreement.",
      ],
    },
    {
      id: "security",
      title: "Keeping it secure",
      body: [
        "The website is served over an encrypted connection, form submissions are validated and checked for abuse, and access to enquiries is limited to the people who need it. No method of transmission over the internet is completely secure, but we work to protect your information and to act quickly if something goes wrong.",
      ],
    },
    {
      id: "your-rights",
      title: "Your rights",
      body: [
        "Under the Nigeria Data Protection Act 2023 you have the right to:",
        {
          list: [
            "Ask for a copy of the personal information we hold about you.",
            "Ask us to correct information that is wrong or incomplete.",
            "Ask us to delete your information, or to restrict how we use it.",
            "Object to how we use your information, or withdraw your consent.",
            "Ask us to transfer your information to you or to another organisation.",
          ],
        },
        `To use any of these rights, email ${email}. If you are not satisfied with our response, you can complain to the Nigeria Data Protection Commission.`,
      ],
    },
    {
      id: "children",
      title: "Children",
      body: [
        "Our services are for adults. We do not knowingly collect personal information from anyone under 18.",
      ],
    },
    {
      id: "changes",
      title: "Changes to this policy",
      body: [
        `We may update this policy from time to time. The latest version will always be at ${url}/privacy, with the date it was last updated.`,
      ],
    },
  ],
};

export const termsOfUse: LegalDocument = {
  title: "Terms of Use",
  intro: `These terms govern your use of ${displayUrl}, the website of ${name} ("Intelle", "we", "us"). By using the website you agree to them. If you do not agree, please do not use the website.`,
  sections: [
    {
      id: "about-the-website",
      title: "About the website",
      body: [
        "The website tells you about our title, escrow, settlement, property data and rental services and lets you contact us or book a consultation.",
        "Using the website, sending an enquiry or booking a consultation does not make you our client. Any services we provide are governed by a separate written agreement, which takes priority over these terms.",
      ],
    },
    {
      id: "not-advice",
      title: "Information, not advice",
      body: [
        "The content on this website is general information. It is not legal, financial or investment advice, and you should not rely on it for a particular transaction. Speak to us, or to a qualified professional, about your own circumstances.",
        "We work to keep the website accurate and up to date, but we do not guarantee that everything on it is complete, current or free of errors. Services, timelines and locations described on the website may change.",
      ],
    },
    {
      id: "using-the-website",
      title: "Using the website",
      body: [
        "You agree to use the website lawfully and not to:",
        {
          list: [
            "Give false information or pretend to be someone else in our forms.",
            "Send spam, malicious code or content that is unlawful, abusive or defamatory.",
            "Try to gain unauthorised access to the website or the systems behind it, or disrupt how it works.",
            "Use automated tools to scrape, copy or overload the website.",
          ],
        },
      ],
    },
    {
      id: "intellectual-property",
      title: "Intellectual property",
      body: [
        `The website and its content, including text, design, graphics, logos and the ${company.shortName} name and marks, belong to ${name} or our licensors. You may view and print pages for your own, non-commercial use. You may not copy, reproduce or reuse them for any other purpose without our written permission.`,
      ],
    },
    {
      id: "third-party-links",
      title: "Links to other websites",
      body: [
        "The website may link to other websites, such as our social media profiles. We do not control those websites and are not responsible for their content or how they handle your information.",
      ],
    },
    {
      id: "privacy",
      title: "Your privacy",
      body: [
        "Our Privacy Policy explains how we handle the personal information you give us through the website. It forms part of these terms.",
      ],
    },
    {
      id: "liability",
      title: "Our liability",
      body: [
        'The website is provided "as is". To the extent the law allows, we are not liable for any loss arising from your use of the website or your reliance on its content, or from the website being unavailable.',
        "Nothing in these terms limits any liability that cannot be limited under Nigerian law. Our responsibilities for any services you engage us for are set out in your agreement with us.",
      ],
    },
    {
      id: "governing-law",
      title: "Governing law",
      body: [
        "These terms are governed by the laws of the Federal Republic of Nigeria, and the Nigerian courts have jurisdiction over any dispute about them.",
      ],
    },
    {
      id: "changes",
      title: "Changes to these terms",
      body: [
        `We may update these terms from time to time. The latest version will always be at ${url}/terms, with the date it was last updated. Continuing to use the website after a change means you accept the updated terms.`,
      ],
    },
    {
      id: "contact",
      title: "Contact us",
      body: [`If you have any questions about these terms, email ${email}.`],
    },
  ],
};
