import type { Metadata } from "next";
import { DownloaderView } from "@/presentation/downloader/components/DownloaderView";

export const metadata: Metadata = {
  title: "YouTube Video & Audio Downloader — VeloFetch",
  description: "Inspect and download public YouTube videos and audio tracks fast.",
};

export default function YouTubePage() {
  return (
    <DownloaderView
      activePlatform="youtube"
      headline="YouTube Video Downloader"
      subtitle="Paste a public YouTube video or Shorts URL to inspect available resolutions and audio formats."
      placeholder="https://www.youtube.com/watch?v=..."
    />
  );
}
