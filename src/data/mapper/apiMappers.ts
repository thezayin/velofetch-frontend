import type {
  DlqJob,
  DlqSnapshot,
  DownloadJob,
  InspectResult,
  JobStatus,
  MediaFormat,
  MediaItem,
  Platform,
  PublicConfig,
} from "@/domain/entities/media";

export interface PublicConfigDto {
  ads_enabled: boolean;
  countdown_seconds: number;
  max_file_size_mb: number;
  supported_platforms: string[];
}

export interface MediaFormatDto {
  format_id: string;
  quality_label: string;
  ext: string;
  has_video: boolean;
  has_audio: boolean;
  is_watermark_free: boolean;
  filesize_bytes?: number | null;
}

export interface MediaItemDto {
  id: string;
  title: string;
  source_url: string;
  platform: Platform;
  thumbnail_url?: string | null;
  author?: string | null;
  duration_seconds?: number | null;
  formats: MediaFormatDto[];
}

export interface InspectResponseDto {
  source_url: string;
  platform: Platform;
  is_multi_video: boolean;
  count: number;
  items: MediaItemDto[];
}

export interface DownloadJobDto {
  job_id: string;
  status: JobStatus;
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

export interface DlqJobDto {
  job_id: string;
  job_type: string;
  source_url?: string | null;
  source_urls?: string[] | null;
  format_id: string;
  error_message?: string | null;
  replay_count: number;
}

export interface DlqListResponseDto {
  total_count: number;
  returned_count: number;
  items: DlqJobDto[];
}

export function mapPublicConfig(dto: PublicConfigDto): PublicConfig {
  return {
    adsEnabled: dto.ads_enabled,
    countdownSeconds: dto.countdown_seconds,
    maxFileSizeMb: dto.max_file_size_mb,
    supportedPlatforms: dto.supported_platforms,
  };
}

export function mapMediaFormat(dto: MediaFormatDto): MediaFormat {
  return {
    formatId: dto.format_id,
    qualityLabel: dto.quality_label,
    ext: dto.ext,
    hasVideo: dto.has_video,
    hasAudio: dto.has_audio,
    isWatermarkFree: dto.is_watermark_free,
    filesizeBytes: dto.filesize_bytes ?? null,
  };
}

export function mapMediaItem(dto: MediaItemDto): MediaItem {
  return {
    id: dto.id,
    title: dto.title,
    sourceUrl: dto.source_url,
    platform: dto.platform,
    thumbnailUrl: dto.thumbnail_url ?? null,
    author: dto.author ?? null,
    durationSeconds: dto.duration_seconds ?? null,
    formats: dto.formats.map(mapMediaFormat),
  };
}

export function mapInspectResult(dto: InspectResponseDto): InspectResult {
  return {
    sourceUrl: dto.source_url,
    platform: dto.platform,
    isMultiVideo: dto.is_multi_video,
    count: dto.count,
    items: dto.items.map(mapMediaItem),
  };
}

export function mapDownloadJob(dto: DownloadJobDto): DownloadJob {
  return {
    jobId: dto.job_id,
    status: dto.status,
    downloadUrl: dto.download_url ?? null,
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

export function mapDlqSnapshot(dto: DlqListResponseDto): DlqSnapshot {
  return {
    totalCount: dto.total_count,
    returnedCount: dto.returned_count,
    items: dto.items.map(
      (i): DlqJob => ({
        jobId: i.job_id,
        jobType: i.job_type,
        sourceUrl: i.source_url ?? null,
        sourceUrls: i.source_urls ?? null,
        formatId: i.format_id,
        errorMessage: i.error_message ?? null,
        replayCount: i.replay_count,
      })
    ),
  };
}
