import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";
import { Toaster } from "sonner";
import { ObservabilityProvider } from "@/presentation/shared/components/ObservabilityProvider";
import { getSiteUrl } from "@/presentation/shared/seo/seo";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-jakarta",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(getSiteUrl()),
  title: "VeloFetch — Save Public Videos. Pure. Instant.",
  description:
    "Inspect and archive your own or publicly authorized videos from TikTok, Instagram Reels, YouTube, and public webpages in original quality. Fast, private, and free.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`scroll-smooth ${inter.variable} ${plusJakarta.variable} ${jetbrainsMono.variable}`}
    >
      <head>
     <script
       async
       src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-6152527719551053"
       crossOrigin="anonymous"
     />
   </head>
   <body className="min-h-screen flex flex-col bg-[#F5F7FB] font-sans text-[#0F172A] antialiased selection:bg-[#4F46E5]/15 selection:text-[#4F46E5]">
        <ObservabilityProvider />
        {children}
        <Toaster theme="light" position="bottom-right" richColors />
      </body>
    </html>
  );
}
