import type { Metadata } from "next";
import { DownloaderView } from "@/presentation/downloader/components/DownloaderView";
import {
  buildPlatformMetadata,
  PLATFORM_SEO_CONFIGS,
  SeoStructuredData,
} from "@/presentation/shared/seo";

const config = PLATFORM_SEO_CONFIGS.home;

export const metadata: Metadata = buildPlatformMetadata(config);

export default function Page() {
  return (
    <>
      <DownloaderView
        activePlatform={config.platform}
        subtitle={config.subtitle}
        faqs={config.faqs}
      />
      <SeoStructuredData config={config} />
    </>
  );
}
