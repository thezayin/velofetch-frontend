import type { Metadata } from "next";
import type { Platform } from "@/domain/entities/media";

export interface FaqItem {
  question: string;
  answer: string;
}

export interface PlatformSeoConfig {
  key: string;
  platform: Platform;
  path: string;
  title: string;
  description: string;
  heading: string;
  subtitle: string;
  faqs: FaqItem[];
}

export function getSiteUrl(): string {
  return (
    process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/+$/, "") ||
    "https://velofetch.app"
  );
}

const COMMON_FAQS: FaqItem[] = [
  {
    question:
      "How does VeloFetch save clean MP4 copies of my public TikTok and Instagram Reels?",
    answer:
      "When creators archive or back up their own public posts, VeloFetch fetches the standard publicly accessible MP4 web stream directly from the CDN without re-encoding or adding third-party overlays.",
  },
  {
    question: "Can VeloFetch scan an entire webpage with multiple videos?",
    answer:
      "Yes. Pasting a blog post, media gallery, or playlist URL automatically triggers Page Scanner mode, surfacing every detected video with resolution badges and batch selection.",
  },
  {
    question: "Is VeloFetch GDPR compliant and private?",
    answer:
      "Yes. We do not require accounts or permanently store your files (temporary links auto-expire in 15 minutes), and you can customize or reject non-essential analytics and advertising cookies anytime via Cookie Preferences.",
  },
  {
    question: "What videos am I permitted to download with VeloFetch?",
    answer:
      "VeloFetch is strictly for saving videos you own, content licensed under Creative Commons or in the public domain, or streams you have explicit permission from the rights holder to archive. Bypassing DRM, paywalls, or platform access restrictions is prohibited.",
  },
];

export const PLATFORM_SEO_CONFIGS: Record<string, PlatformSeoConfig> = {
  home: {
    key: "home",
    platform: "generic",
    path: "/",
    title: "VeloFetch — Save Public Videos. Pure. Instant.",
    description:
      "Inspect and archive your own or publicly authorized videos from TikTok, Instagram Reels, YouTube, and public webpages in original quality. Fast, private, and free.",
    heading: "Save Public Videos. Pure. Instant.",
    subtitle:
      "Paste a public link to archive videos you own or have permission to save—or scan a public webpage for embedded MP4 streams in original quality.",
    faqs: COMMON_FAQS,
  },
  tiktok: {
    key: "tiktok",
    platform: "tiktok",
    path: "/tiktok",
    title: "TikTok Public Video Archiver (Clean HD) — VeloFetch",
    description:
      "Archive your own or publicly authorized TikTok videos in crisp 1080p MP4 quality. Fast, free, and zero-log private.",
    heading: "TikTok Video Downloader",
    subtitle:
      "Paste a public TikTok video link you own or are authorized to save to fetch the clean 1080p MP4 stream or audio.",
    faqs: COMMON_FAQS,
  },
  instagram: {
    key: "instagram",
    platform: "instagram",
    path: "/instagram",
    title: "Instagram Reels & Video Downloader HD — VeloFetch",
    description:
      "Archive your own or publicly authorized Instagram Reels and video posts in original Full HD MP4 quality.",
    heading: "Instagram Reels Downloader",
    subtitle:
      "Paste any public Instagram Reel or post URL to inspect and save the original CDN stream in seconds.",
    faqs: COMMON_FAQS,
  },
  youtube: {
    key: "youtube",
    platform: "youtube",
    path: "/youtube",
    title: "YouTube Public Video & Metadata Inspector — VeloFetch",
    description:
      "Inspect metadata and archive your own uploads, Creative Commons, or authorized public YouTube videos in MP4 or audio formats.",
    heading: "YouTube Public Video Inspector",
    subtitle:
      "Paste a public YouTube link to inspect video metadata and save streams you own or are authorized to archive.",
    faqs: COMMON_FAQS,
  },
  facebook: {
    key: "facebook",
    platform: "facebook",
    path: "/facebook",
    title: "Facebook Watch & Reels Video Downloader HD — VeloFetch",
    description:
      "Save public Facebook Watch videos and Reels in crisp HD MP4 directly to your device.",
    heading: "Facebook Video Downloader",
    subtitle:
      "Paste any public Facebook video or Reel link to extract high-definition MP4 formats instantly.",
    faqs: COMMON_FAQS,
  },
  twitter: {
    key: "twitter",
    platform: "twitter",
    path: "/twitter",
    title: "X (Twitter) Video & GIF Downloader HD — VeloFetch",
    description:
      "Download public X (Twitter) video clips and GIFs in full HD MP4 quality with zero-log privacy.",
    heading: "X (Twitter) Video Downloader",
    subtitle:
      "Paste any public X or Twitter post URL to inspect and download original HD video streams.",
    faqs: COMMON_FAQS,
  },
};

export function buildPlatformMetadata(config: PlatformSeoConfig): Metadata {
  const url = `${getSiteUrl()}${config.path === "/" ? "" : config.path}`;
  return {
    title: config.title,
    description: config.description,
    alternates: { canonical: url },
    openGraph: {
      title: config.title,
      description: config.description,
      url,
      siteName: "VeloFetch",
      type: "website",
    },
  };
}

export function SeoStructuredData({ config }: { config: PlatformSeoConfig }) {
  const siteUrl = getSiteUrl();
  const pageUrl = `${siteUrl}${config.path === "/" ? "" : config.path}`;

  const schemas = [
    {
      "@context": "https://schema.org",
      "@type": "WebApplication",
      name: "VeloFetch",
      url: pageUrl,
      applicationCategory: "MultimediaApplication",
      operatingSystem: "All",
      offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
      description: config.description,
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: config.faqs.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: faq.answer,
        },
      })),
    },
  ];

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas) }}
    />
  );
}
