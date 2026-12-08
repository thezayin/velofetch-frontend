import type { Metadata } from "next";
import { DownloaderView } from "@/presentation/downloader/components/DownloaderView";
import {
  buildPlatformMetadata,
  PLATFORM_SEO_CONFIGS,
  SeoStructuredData,
} from "@/presentation/shared/seo";

const config = PLATFORM_SEO_CONFIGS.instagram;

export const metadata: Metadata = buildPlatformMetadata(config);

export default function PlatformPage() {
  return (
    <>
      <DownloaderView
        defaultPlatform={config.platform}
        heading={config.heading}
        subtitle={config.subtitle}
      />
      <div className="px-4 pb-16">
        <SeoStructuredData config={config} />
      </div>
    </>
  );
}
