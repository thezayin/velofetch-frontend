import type { Metadata } from "next";
import { DownloaderView } from "@/presentation/downloader/components/DownloaderView";

export const metadata: Metadata = {
  title: "Instagram Reels & Video Downloader — VeloFetch",
  description: "Download public Instagram Reels, videos, and carousel posts.",
};

export default function InstagramPage() {
  return (
    <DownloaderView
      activePlatform="instagram"
      headline="Instagram Reels Downloader"
      subtitle="Paste a public Instagram Reel or post URL to inspect single or multi-video media."
      placeholder="https://www.instagram.com/reel/..."
    />
  );
}
