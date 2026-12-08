import type { Metadata } from "next";
import { DownloaderView } from "@/presentation/downloader/components/DownloaderView";

export const metadata: Metadata = {
  title: "TikTok Video Downloader (No Watermark) — VeloFetch",
  description: "Download public TikTok videos cleanly without watermarks.",
};

export default function TikTokPage() {
  return (
    <DownloaderView
      activePlatform="tiktok"
      headline="TikTok Video Downloader"
      subtitle="Paste a public TikTok link to inspect watermark-free MP4 and audio options."
      placeholder="https://www.tiktok.com/@user/video/..."
    />
  );
}
