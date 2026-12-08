import type { Metadata } from "next";
import { DownloaderView } from "@/presentation/downloader/components/DownloaderView";

export const metadata: Metadata = {
  title: "Facebook Video Downloader — VeloFetch",
  description: "Download public Facebook videos and Reels in HD quality.",
};

export default function FacebookPage() {
  return (
    <DownloaderView
      activePlatform="facebook"
      headline="Facebook Video Downloader"
      subtitle="Paste a public Facebook video or watch URL to inspect available qualities."
      placeholder="https://www.facebook.com/watch/?v=..."
    />
  );
}
