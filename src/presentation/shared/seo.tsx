import type { Metadata } from "next";
import type { PlatformId } from "@/domain/entities/media";

export interface FaqItem {
  question: string;
  answer: string;
}

export interface PlatformSeoConfig {
  platform: PlatformId;
  path: string;
  title: string;
  description: string;
  heading: string;
  subtitle: string;
  faqs: FaqItem[];
}

export function getSiteUrl(): string {
  return (process.env.NEXT_PUBLIC_SITE_URL || "https://velofetch.app").replace(
    /\/+$/,
    ""
  );
}

export function buildPlatformMetadata(config: PlatformSeoConfig): Metadata {
  const siteUrl = getSiteUrl();
  const canonicalUrl = `${siteUrl}${config.path === "/" ? "" : config.path}`;

  return {
    title: config.title,
    description: config.description,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      type: "website",
      siteName: "VeloFetch",
      title: config.title,
      description: config.description,
      url: canonicalUrl,
    },
    twitter: {
      card: "summary_large_image",
      title: config.title,
      description: config.description,
    },
  };
}

export const PLATFORM_SEO_CONFIGS: Record<
  "home" | "youtube" | "tiktok" | "instagram" | "facebook" | "twitter",
  PlatformSeoConfig
> = {
  home: {
    platform: "generic",
    path: "/",
    title: "VeloFetch — Fast Video & Media Downloader (MP4 & MP3)",
    description:
      "Inspect and download public videos and audio from YouTube, TikTok, Instagram, Facebook, and X in high quality without watermarks.",
    heading: "Fast Media Downloader",
    subtitle:
      "Paste any public link from YouTube, TikTok, Instagram, Facebook, or X to inspect formats and download in seconds.",
    faqs: [
      {
        question: "Which platforms does VeloFetch support?",
        answer:
          "VeloFetch supports public video and audio links from YouTube, TikTok, Instagram Reels, Facebook, and X (Twitter), plus direct media URLs.",
      },
      {
        question: "Do I need to install an app or browser extension?",
        answer:
          "No. VeloFetch runs directly in your browser on desktop, iOS, and Android with zero software installation.",
      },
      {
        question: "How long are prepared files kept?",
        answer:
          "Downloaded media files are processed temporarily and automatically purged after a short retention window for privacy.",
      },
    ],
  },
  youtube: {
    platform: "youtube",
    path: "/youtube",
    title: "YouTube Video Downloader — 1080p MP4 & Audio | VeloFetch",
    description:
      "Download public YouTube videos and Shorts in crisp 1080p MP4 or extract audio tracks directly in your browser.",
    heading: "YouTube Video Downloader",
    subtitle:
      "Inspect public YouTube videos and Shorts, compare available resolutions, and save clean MP4 or audio files.",
    faqs: [
      {
        question: "Can I download YouTube videos in 1080p MP4?",
        answer:
          "Yes. Paste any public YouTube video or Shorts URL to inspect available MP4 video and audio streams up to 1080p.",
      },
      {
        question: "Does VeloFetch support YouTube Shorts?",
        answer:
          "Yes, paste the YouTube Shorts share link directly into the input box and click Inspect Link.",
      },
      {
        question: "Can I save audio-only tracks from YouTube?",
        answer:
          "When audio streams are exposed by the source, VeloFetch lists audio-only formats alongside video streams.",
      },
    ],
  },
  tiktok: {
    platform: "tiktok",
    path: "/tiktok",
    title: "TikTok Video Downloader — Watermark-Free MP4 | VeloFetch",
    description:
      "Save public TikTok videos in high-definition MP4 without watermarks on mobile or desktop.",
    heading: "TikTok Video Downloader",
    subtitle:
      "Paste a public TikTok link to fetch clean, watermark-free MP4 video streams in seconds.",
    faqs: [
      {
        question: "Are TikTok downloads free of watermarks?",
        answer:
          "VeloFetch prioritizes watermark-free source streams whenever provided by the public TikTok post.",
      },
      {
        question: "Does this work with vm.tiktok.com short links?",
        answer:
          "Yes. Both full tiktok.com URLs and mobile vm.tiktok.com short links are resolved automatically.",
      },
      {
        question: "Can I download private TikTok videos?",
        answer:
          "No. VeloFetch only processes publicly accessible TikTok posts.",
      },
    ],
  },
  instagram: {
    platform: "instagram",
    path: "/instagram",
    title: "Instagram Reels & Video Downloader — HD MP4 | VeloFetch",
    description:
      "Download public Instagram Reels and video posts in original MP4 quality without logging in.",
    heading: "Instagram Reels Downloader",
    subtitle:
      "Inspect public Instagram Reels and video posts and save crisp MP4 files with zero account login.",
    faqs: [
      {
        question: "Do I need to log into Instagram to download Reels?",
        answer:
          "No login is required. Paste the public Reel or video post link to inspect and save it.",
      },
      {
        question: "Are carousel video posts supported?",
        answer:
          "Yes. Multi-item public posts display each available video item so you can download them individually or in bulk.",
      },
      {
        question: "What format are Instagram Reels saved in?",
        answer:
          "Instagram videos and Reels are saved as standard MP4 files compatible with all phones and editors.",
      },
    ],
  },
  facebook: {
    platform: "facebook",
    path: "/facebook",
    title: "Facebook Video Downloader — HD & SD MP4 | VeloFetch",
    description:
      "Save public Facebook videos and Reels in HD or SD MP4 format directly from your browser.",
    heading: "Facebook Video Downloader",
    subtitle:
      "Paste a public Facebook watch, post, or Reel link to inspect HD and SD MP4 streams.",
    faqs: [
      {
        question: "Can I choose between HD and SD quality for Facebook videos?",
        answer:
          "Yes. After inspecting the link, VeloFetch lists all available HD and SD streams along with file sizes.",
      },
      {
        question: "Do fb.watch short links work?",
        answer:
          "Yes, both facebook.com video URLs and fb.watch short links are supported.",
      },
      {
        question: "Can I download videos from private Facebook groups?",
        answer:
          "No. Only publicly viewable Facebook videos and Reels can be inspected.",
      },
    ],
  },
  twitter: {
    platform: "twitter",
    path: "/twitter",
    title: "X / Twitter Video Downloader — MP4 & GIF | VeloFetch",
    description:
      "Download public videos and GIFs from X (Twitter) posts in high-bitrate MP4 format.",
    heading: "X / Twitter Video Downloader",
    subtitle:
      "Paste any public x.com or twitter.com post URL to inspect video bitrates and download MP4 files.",
    faqs: [
      {
        question: "Does VeloFetch work with both x.com and twitter.com links?",
        answer:
          "Yes. Both x.com and legacy twitter.com post URLs are supported seamlessly.",
      },
      {
        question: "Can I download GIFs posted on X?",
        answer:
          "Yes. Animated GIFs on X are served as looping MP4 streams and can be saved directly.",
      },
      {
        question: "How do I pick the highest resolution video on X?",
        answer:
          "Click Inspect Link to view all available resolutions and select the highest-bitrate MP4 option.",
      },
    ],
  },
};

export function SeoStructuredData({ config }: { config: PlatformSeoConfig }) {
  const siteUrl = getSiteUrl();
  const pageUrl = `${siteUrl}${config.path === "/" ? "" : config.path}`;

  const softwareSchema = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: config.heading,
    applicationCategory: "MultimediaApplication",
    operatingSystem: "Web, iOS, Android, Windows, macOS",
    url: pageUrl,
    description: config.description,
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
    },
  };

  const faqSchema = {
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
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([softwareSchema, faqSchema]),
        }}
      />
      <section
        aria-label="Frequently Asked Questions"
        className="mx-auto mt-12 w-full max-w-3xl border-t border-zinc-800/80 pt-8"
      >
        <h2 className="mb-4 text-lg font-semibold text-zinc-100">
          Frequently Asked Questions
        </h2>
        <div className="space-y-3">
          {config.faqs.map((faq) => (
            <details
              key={faq.question}
              className="group rounded-xl border border-zinc-800 bg-zinc-900/50 px-4 py-3"
            >
              <summary className="cursor-pointer list-none font-medium text-zinc-200 marker:hidden">
                {faq.question}
              </summary>
              <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                {faq.answer}
              </p>
            </details>
          ))}
        </div>
      </section>
    </>
  );
}
