import type { Metadata } from "next";
import {
  LegalDocumentShell,
  type LegalSection,
} from "@/presentation/legal/components/LegalDocumentShell";

export const metadata: Metadata = {
  title: "Privacy Policy & GDPR — VeloFetch",
  description:
    "How VeloFetch protects your privacy, handles ephemeral media processing, and complies with UK GDPR and EU GDPR.",
};

const PRIVACY_SECTIONS: LegalSection[] = [
  {
    title: "1. Data Controller & Scope",
    paragraphs: [
      "VeloFetch operates from London, United Kingdom and processes minimal technical data strictly necessary to inspect and deliver publicly accessible media streams requested by you.",
      "We do not require user accounts, do not maintain permanent download histories, and do not sell personal data to third parties.",
    ],
  },
  {
    title: "2. Information We Process",
    paragraphs: [
      "Depending on how you interact with VeloFetch, we process only the following categories of data:",
    ],
    bullets: [
      "Submitted URLs & Job Metadata: Public media links and selected format identifiers processed transiently in Redis to fulfill your download request.",
      "Ephemeral Media Cache: Merged media files are temporarily stored in encrypted Cloudflare R2 storage and automatically deleted within 15 minutes (900 seconds).",
      "Security & Anti-Abuse Signals: Cloudflare Turnstile verification tokens, IP-based rate-limiting counters, and request IDs used solely to prevent automated abuse.",
      "Optional Analytics & Consent Preferences: Your cookie consent choices stored locally in your browser (localStorage). PostHog analytics loads only if you explicitly opt in.",
      "Contact & DMCA Submissions: Name, email address, and message details voluntarily submitted via our Contact form.",
    ],
  },
  {
    title: "3. Lawful Bases Under UK & EU GDPR",
    paragraphs: [
      "Under Article 6 of the UK GDPR and EU GDPR, we rely on the following lawful bases:",
    ],
    bullets: [
      "Performance of a Service Requested by You (Art. 6(1)(b)): Inspecting links and preparing temporary download streams.",
      "Legitimate Interests (Art. 6(1)(f)): Protecting infrastructure integrity, mitigating DDoS/bot abuse, and enforcing rate limits.",
      "Consent (Art. 6(1)(a)): Optional analytics cookies and processing contact form inquiries.",
    ],
  },
  {
    title: "4. Sub-Processors & International Transfers",
    paragraphs: [
      "We partner with vetted infrastructure providers bound by Data Processing Agreements and Standard Contractual Clauses where applicable: Render (compute hosting), Cloudflare (Turnstile & R2 object storage), Redis (ephemeral queue state), PostHog EU (opt-in telemetry), and Resend (transactional support email).",
    ],
  },
  {
    title: "5. Your GDPR Rights",
    paragraphs: [
      "If you are located in the United Kingdom or European Economic Area, you have the right to access, rectify, erase, restrict, or object to the processing of your personal data, as well as the right to withdraw cookie consent at any time via Cookie Preferences in the footer.",
      "To exercise any data protection right, email support@velofetch.app or submit a request through our Contact page. We respond within 30 days.",
    ],
  },
];

export default function PrivacyPage() {
  return (
    <LegalDocumentShell
      eyebrow="Legal & Compliance"
      title="Privacy Policy & GDPR"
      lastUpdated="December 2026"
      summary="VeloFetch is engineered around data minimization: no user accounts, no stored download logs, and automatic 15-minute deletion of temporary media files."
      sections={PRIVACY_SECTIONS}
    />
  );
}
