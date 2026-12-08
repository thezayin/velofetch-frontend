import type { Metadata } from "next";
import { Toaster } from "sonner";
import { ObservabilityProvider } from "@/presentation/shared/ObservabilityProvider";
import { getSiteUrl } from "@/presentation/shared/seo";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(getSiteUrl()),
  title: "VeloFetch — Fast Video & Media Downloader",
  description:
    "Download public videos from YouTube, TikTok, Instagram, Facebook, and X in high quality.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className="bg-zinc-950 text-zinc-100 antialiased">
        <ObservabilityProvider />
        {children}
        <Toaster theme="dark" position="bottom-right" richColors />
      </body>
    </html>
  );
}
