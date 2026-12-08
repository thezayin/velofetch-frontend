import type { Metadata } from "next";
import {
  LegalDocumentShell,
  type LegalSection,
} from "@/presentation/legal/components/LegalDocumentShell";

export const metadata: Metadata = {
  title: "Terms of Service — VeloFetch",
  description:
    "Terms governing acceptable use, intellectual property responsibilities, and service limitations for VeloFetch.",
};

const TERMS_SECTIONS: LegalSection[] = [
  {
    title: "1. Acceptance of Terms",
    paragraphs: [
      "By accessing or using VeloFetch (velofetch-frontend.onrender.com and associated APIs), you agree to be bound by these Terms of Service and our Privacy Policy & GDPR notice. If you do not agree, please discontinue use immediately.",
    ],
  },
  {
    title: "2. Permitted Use & User Responsibility",
    paragraphs: [
      "VeloFetch is a technical utility that formats and fetches publicly accessible media streams at your explicit direction. You are solely responsible for ensuring that your use complies with applicable copyright laws and the terms of the source platform.",
    ],
    bullets: [
      "Only download content you own, have explicit permission from the rights holder to download, or are permitted to save under applicable fair dealing / fair use exceptions.",
      "Do not use VeloFetch to bypass paywalls, DRM protections, authentication gates, or private account restrictions.",
      "Do not redistribute, resell, or commercially exploit downloaded third-party media without authorization from the copyright owner.",
    ],
  },
  {
    title: "3. Fair Use & Rate Limits",
    paragraphs: [
      "To keep VeloFetch fast and reliable for everyone, automated scraping, high-frequency API polling, or circumvention of Cloudflare Turnstile and rate limits is strictly prohibited. Temporary download links expire automatically after 15 minutes.",
    ],
  },
  {
    title: "4. Intellectual Property & DMCA",
    paragraphs: [
      "VeloFetch is an independent utility and is not affiliated with, endorsed by, or sponsored by YouTube, Google, TikTok, Meta, Instagram, X, or any other third-party platform. All trademarks, logos, and media streams remain the property of their respective owners.",
      "VeloFetch does not host, index, or archive user-submitted videos on a permanent basis, and does not facilitate the downloading of streams restricted by source platform access controls.",
      "If you are a copyright owner and believe VeloFetch is being used in connection with infringing material, please submit a notice via our Contact & DMCA page or email support@velofetch.app.",
    ],
  },
  {
    title: "5. Disclaimer of Warranties & Limitation of Liability",
    paragraphs: [
      "VeloFetch is provided on an 'as is' and 'as available' basis without warranties of uninterrupted availability or compatibility with third-party platform changes. To the maximum extent permitted under the laws of England and Wales, VeloFetch shall not be liable for indirect, incidental, or consequential damages arising from your use of the service.",
    ],
  },
];

export default function TermsPage() {
  return (
    <LegalDocumentShell
      eyebrow="Legal & Compliance"
      title="Terms of Service"
      lastUpdated="December 2026"
      summary="Please review these terms carefully before using VeloFetch to inspect or download publicly available video streams."
      sections={TERMS_SECTIONS}
    />
  );
}
