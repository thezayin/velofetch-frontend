export type Platform =
  | "tiktok"
  | "instagram"
  | "youtube"
  | "facebook"
  | "twitter"
  | "generic";

export type JobStatus = "queued" | "processing" | "ready" | "failed";

export interface PublicConfig {
  adsEnabled: boolean;
  countdownSeconds: number;
  maxFileSizeMb: number;
  supportedPlatforms: string[];
}

export interface MediaFormat {
  formatId: string;
  qualityLabel: string;
  ext: string;
  hasVideo: boolean;
  hasAudio: boolean;
  isWatermarkFree: boolean;
  filesizeBytes: number | null;
}

export interface MediaItem {
  id: string;
  title: string;
  sourceUrl: string;
  platform: Platform;
  thumbnailUrl: string | null;
  author: string | null;
  durationSeconds: number | null;
  formats: MediaFormat[];
}

export interface InspectResult {
  sourceUrl: string;
  platform: Platform;
  isMultiVideo: boolean;
  count: number;
  items: MediaItem[];
}

export interface DownloadJob {
  jobId: string;
  status: JobStatus;
  downloadUrl: string | null;
  filename: string | null;
  errorMessage: string | null;
  expiresAt: string | null;
  stage: string | null;
  progress: number | null;
  downloadedBytes: number | null;
  totalBytes: number | null;
  uploadBytes: number | null;
}
