import type { Metadata } from "next";
import { DownloaderScreen } from "@/presentation/downloader/components/DownloaderScreen";
import {
  buildPlatformMetadata,
  PLATFORM_SEO_CONFIGS,
  SeoStructuredData,
} from "@/presentation/shared/seo/seo";

const config = PLATFORM_SEO_CONFIGS.instagram;

export const metadata: Metadata = buildPlatformMetadata(config);

export default function Page() {
  return (
    <>
      <DownloaderScreen
        initialPlatform={config.platform}
        headline={config.heading}
        subtitle={config.subtitle}
        faqs={config.faqs}
      />
      <SeoStructuredData config={config} />
    </>
  );
}
