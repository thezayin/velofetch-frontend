import type { DlqJob, DlqSnapshot } from "@/domain/entities/admin";
import type { ContactReceipt } from "@/domain/entities/contact";
import type {
  DownloadJob,
  InspectResult,
  JobStatus,
  MediaFormat,
  MediaItem,
  Platform,
  PublicConfig,
} from "@/domain/entities/media";

export interface PublicConfigDto {
  ads_enabled?: boolean;
  countdown_seconds?: number;
  max_file_size_mb?: number;
  supported_platforms?: string[];
}

export interface MediaFormatDto {
  format_id: string;
  quality_label?: string;
  ext?: string;
  has_video?: boolean;
  has_audio?: boolean;
  is_watermark_free?: boolean;
  filesize_bytes?: number | null;
}

export interface MediaItemDto {
  id?: string;
  title?: string;
  source_url?: string;
  platform?: string;
  thumbnail_url?: string | null;
  author?: string | null;
  duration_seconds?: number | null;
  formats?: MediaFormatDto[];
}

export interface InspectResponseDto {
  source_url?: string;
  platform?: string;
  is_multi_video?: boolean;
  count?: number;
  items?: MediaItemDto[];
  title?: string;
  thumbnail_url?: string | null;
  author?: string | null;
  duration_seconds?: number | null;
  formats?: MediaFormatDto[];
}

export interface JobResponseDto {
  job_id: string;
  status: string;
  download_url?: string | null;
  filename?: string | null;
  error_message?: string | null;
  expires_at?: string | null;
  stage?: string | null;
  progress?: number | null;
  downloaded_bytes?: number | null;
  total_bytes?: number | null;
  upload_bytes?: number | null;
}

export interface ContactResponseDto {
  status?: string;
  reference_id?: string;
}

export interface DlqJobDto {
  job_id: string;
  job_type?: string;
  source_url?: string | null;
  source_urls?: string[] | null;
  format_id?: string;
  error_message?: string | null;
  replay_count?: number;
}

export interface DlqSnapshotDto {
  total_count?: number;
  returned_count?: number;
  items?: DlqJobDto[];
}

const KNOWN_PLATFORMS = new Set<Platform>([
  "tiktok",
  "instagram",
  "youtube",
  "facebook",
  "twitter",
  "generic",
]);

function normalizePlatform(raw?: string): Platform {
  const lower = (raw ?? "generic").toLowerCase() as Platform;
  return KNOWN_PLATFORMS.has(lower) ? lower : "generic";
}

function normalizeJobStatus(raw?: string): JobStatus {
  const lower = (raw ?? "queued").toLowerCase();
  if (lower === "processing" || lower === "running") return "processing";
  if (lower === "ready" || lower === "completed") return "ready";
  if (lower === "failed" || lower === "error") return "failed";
  return "queued";
}

export class ApiMappers {
  static mapPublicConfig(dto: PublicConfigDto): PublicConfig {
    return {
      adsEnabled: dto.ads_enabled ?? true,
      countdownSeconds: dto.countdown_seconds ?? 5,
      maxFileSizeMb: dto.max_file_size_mb ?? 500,
      supportedPlatforms: dto.supported_platforms ?? [
        "tiktok",
        "instagram",
        "youtube",
        "facebook",
        "twitter",
        "generic",
      ],
    };
  }

  static mapFormat(dto: MediaFormatDto): MediaFormat {
    return {
      formatId: dto.format_id,
      qualityLabel: dto.quality_label ?? dto.format_id,
      ext: dto.ext ?? "mp4",
      hasVideo: dto.has_video ?? true,
      hasAudio: dto.has_audio ?? true,
      isWatermarkFree: dto.is_watermark_free ?? true,
      filesizeBytes: dto.filesize_bytes ?? null,
    };
  }

  static mapMediaItem(
    dto: MediaItemDto,
    fallbackUrl: string,
    fallbackPlatform: Platform,
    index: number
  ): MediaItem {
    const mappedFormats = (dto.formats ?? []).map((f) => ApiMappers.mapFormat(f));
    const formats: MediaFormat[] =
      mappedFormats.length > 0
        ? mappedFormats
        : [
            {
              formatId: "bestvideo+bestaudio/best",
              qualityLabel: "1080p Full HD",
              ext: "mp4",
              hasVideo: true,
              hasAudio: true,
              isWatermarkFree: true,
              filesizeBytes: null,
            },
          ];

    return {
      id: dto.id ?? `media-${index + 1}`,
      title: dto.title ?? "Untitled Media Stream",
      sourceUrl: dto.source_url ?? fallbackUrl,
      platform: dto.platform ? normalizePlatform(dto.platform) : fallbackPlatform,
      thumbnailUrl: dto.thumbnail_url ?? null,
      author: dto.author ?? null,
      durationSeconds: dto.duration_seconds ?? null,
      formats,
    };
  }

  static mapInspectResult(
    dto: InspectResponseDto,
    requestedUrl: string
  ): InspectResult {
    const sourceUrl = dto.source_url ?? requestedUrl;
    const platform = normalizePlatform(dto.platform);

    const rawItems: MediaItemDto[] =
      Array.isArray(dto.items) && dto.items.length > 0
        ? dto.items
        : [
            {
              id: "media-1",
              title: dto.title,
              source_url: sourceUrl,
              platform,
              thumbnail_url: dto.thumbnail_url,
              author: dto.author,
              duration_seconds: dto.duration_seconds,
              formats: dto.formats,
            },
          ];

    const items = rawItems.map((item, idx) =>
      ApiMappers.mapMediaItem(item, sourceUrl, platform, idx)
    );

    return {
      sourceUrl,
      platform,
      isMultiVideo: Boolean(dto.is_multi_video ?? items.length > 1),
      count: dto.count ?? items.length,
      items,
    };
  }

  static mapDownloadJob(
    dto: JobResponseDto,
    resolveDownloadUrl: (rawUrl: string) => string
  ): DownloadJob {
    return {
      jobId: dto.job_id,
      status: normalizeJobStatus(dto.status),
      downloadUrl: dto.download_url ? resolveDownloadUrl(dto.download_url) : null,
      filename: dto.filename ?? null,
      errorMessage: dto.error_message ?? null,
      expiresAt: dto.expires_at ?? null,
      stage: dto.stage ?? null,
      progress: dto.progress ?? null,
      downloadedBytes: dto.downloaded_bytes ?? null,
      totalBytes: dto.total_bytes ?? null,
      uploadBytes: dto.upload_bytes ?? null,
    };
  }

  static mapContactReceipt(dto: ContactResponseDto): ContactReceipt {
    return {
      status: dto.status ?? "received",
      referenceId: dto.reference_id ?? "VF-REF",
    };
  }

  static mapDlqSnapshot(dto: DlqSnapshotDto): DlqSnapshot {
    const items: DlqJob[] = (dto.items ?? []).map((item) => ({
      jobId: item.job_id,
      jobType: item.job_type ?? "single",
      sourceUrl: item.source_url ?? null,
      sourceUrls: item.source_urls ?? null,
      formatId: item.format_id ?? "best",
      errorMessage: item.error_message ?? null,
      replayCount: item.replay_count ?? 0,
    }));

    return {
      totalCount: dto.total_count ?? items.length,
      returnedCount: dto.returned_count ?? items.length,
      items,
    };
  }
}
