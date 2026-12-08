import type { Metadata } from "next";
import {
  LegalDocumentShell,
  type LegalSection,
} from "@/presentation/legal/components/LegalDocumentShell";

export const metadata: Metadata = {
  title: "DMCA & Copyright Policy — VeloFetch",
  description:
    "How copyright holders can submit a DMCA takedown or URL block request to VeloFetch.",
};

const DMCA_SECTIONS: LegalSection[] = [
  {
    title: "1. Respect for Intellectual Property",
    paragraphs: [
      "VeloFetch respects the intellectual property rights of creators, publishers, and platforms. VeloFetch functions strictly as an automated technical tool that fetches publicly accessible streams at a user's explicit request and does not permanently store, index, or distribute copyrighted media.",
      "Any temporary file generated during processing is stored in private, non-searchable object storage and is automatically deleted within 15 minutes.",
    ],
  },
  {
    title: "2. Submitting a DMCA Takedown or Domain Block Request",
    paragraphs: [
      "If you are a copyright owner or authorized agent and wish to block specific URLs or domains from being processed through VeloFetch, please submit a written notice containing:",
    ],
    bullets: [
      "Identification of the copyrighted work(s) claimed to have been infringed.",
      "The exact source URL(s) or domain pattern(s) you request to be restricted.",
      "Your full name, organization (if applicable), mailing address, telephone number, and email address.",
      "A statement that you have a good-faith belief that use of the material in the manner complained of is not authorized by the copyright owner, its agent, or the law.",
      "A statement, made under penalty of perjury, that the information in your notice is accurate and that you are authorized to act on behalf of the copyright owner, accompanied by your physical or electronic signature.",
    ],
  },
  {
    title: "3. Designated Compliance Contact",
    paragraphs: [
      "Send DMCA notices directly to our compliance desk at support@velofetch.app with the subject line 'DMCA Takedown Notice', or submit them through our Contact & DMCA form. Valid notices are reviewed and added to our technical URL/domain blocklist promptly.",
      "In accordance with applicable copyright law, VeloFetch enforces a strict repeat-infringer policy and permanently restricts access or blocks domains associated with repeated valid infringement notices.",
    ],
  },
  {
    title: "4. Counter-Notification",
    paragraphs: [
      "If you believe a URL or domain was restricted in error or misidentification, you may submit a written counter-notification to support@velofetch.app including the restricted URL, your contact details, and a statement under penalty of perjury explaining why the restriction was mistaken.",
    ],
  },
];

export default function DmcaPage() {
  return (
    <LegalDocumentShell
      eyebrow="Legal & Compliance"
      title="DMCA & Copyright Policy"
      lastUpdated="December 2026"
      summary="VeloFetch does not host or archive user-submitted videos. Copyright owners may submit URL or domain block requests below."
      sections={DMCA_SECTIONS}
    />
  );
}
