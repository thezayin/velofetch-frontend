import type { Metadata } from "next";
import { DownloaderView } from "@/presentation/downloader/components/DownloaderView";

export const metadata: Metadata = {
  title: "X (Twitter) Video & GIF Downloader — VeloFetch",
  description: "Download public videos and GIFs from X (Twitter) posts.",
};

export default function TwitterPage() {
  return (
    <DownloaderView
      activePlatform="twitter"
      headline="X / Twitter Video Downloader"
      subtitle="Paste a public X or Twitter post link to extract MP4 video streams."
      placeholder="https://x.com/user/status/..."
    />
  );
}
