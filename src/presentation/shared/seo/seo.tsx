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
      "How does VeloFetch download TikTok and Instagram Reels without watermarks?",
    answer:
      "Instead of blurring or cropping the video, VeloFetch locates the clean, original MP4 stream stored on the platform's CDN before any bouncing watermark overlay is applied.",
  },
  {
    question: "Can VeloFetch scan an entire webpage with multiple videos?",
    answer:
      "Yes. Pasting a blog post, media gallery, or playlist URL automatically triggers Page Scanner mode, surfacing every detected video with resolution badges and batch selection.",
  },
  {
    question: "Is VeloFetch GDPR compliant and private?",
    answer:
      "Yes. We do not require accounts or store your downloads, and you can customize or reject non-essential analytics and advertising cookies anytime via Cookie Preferences.",
  },
];

export const PLATFORM_SEO_CONFIGS: Record<string, PlatformSeoConfig> = {
  home: {
    key: "home",
    platform: "generic",
    path: "/",
    title: "VeloFetch — Download Any Video. Pure. Instant.",
    description:
      "Download public videos from TikTok, Instagram Reels, YouTube 4K, and any webpage with zero watermarks. Fast, private, and free.",
    heading: "Download Any Video. Pure. Instant.",
    subtitle:
      "Paste any TikTok, Instagram Reel, or YouTube link—or drop an entire webpage URL to scan and save every embedded video in original quality.",
    faqs: COMMON_FAQS,
  },
  tiktok: {
    key: "tiktok",
    platform: "tiktok",
    path: "/tiktok",
    title: "TikTok Video Downloader (No Watermark HD) — VeloFetch",
    description:
      "Save public TikTok videos in crisp 1080p MP4 without bouncing watermarks or logos. Fast, free, and zero-log private.",
    heading: "TikTok Video Downloader",
    subtitle:
      "Paste any public TikTok video link to extract the clean, watermark-free 1080p MP4 stream or original MP3 audio.",
    faqs: COMMON_FAQS,
  },
  instagram: {
    key: "instagram",
    platform: "instagram",
    path: "/instagram",
    title: "Instagram Reels & Video Downloader HD — VeloFetch",
    description:
      "Download public Instagram Reels and video posts in original Full HD MP4 quality with zero watermarks.",
    heading: "Instagram Reels Downloader",
    subtitle:
      "Paste any public Instagram Reel or post URL to inspect and save the original CDN stream in seconds.",
    faqs: COMMON_FAQS,
  },
  youtube: {
    key: "youtube",
    platform: "youtube",
    path: "/youtube",
    title: "YouTube 4K & 1080p MP4 Video Downloader — VeloFetch",
    description:
      "Download public YouTube videos in 4K UHD, 1080p Full HD MP4, or high-bitrate MP3 audio.",
    heading: "YouTube 4K Video Downloader",
    subtitle:
      "Paste any public YouTube link to inspect available 4K, 1080p, 720p, and MP3 streams.",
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
