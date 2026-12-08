import type { Metadata } from "next";
import { DownloaderScreen } from "@/presentation/downloader/components/DownloaderScreen";
import {
  buildPlatformMetadata,
  PLATFORM_SEO_CONFIGS,
  SeoStructuredData,
} from "@/presentation/shared/seo/seo";

const config = PLATFORM_SEO_CONFIGS.home;

export const metadata: Metadata = buildPlatformMetadata(config);

export default function Page() {
  return (
    <>
      <DownloaderScreen
        initialPlatform={config.platform}
        subtitle={config.subtitle}
        faqs={config.faqs}
      />
      <SeoStructuredData config={config} />
    </>
  );
}
