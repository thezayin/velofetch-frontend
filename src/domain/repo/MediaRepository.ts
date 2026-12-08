import type {
  DownloadJob,
  InspectResult,
  PublicConfig,
} from "../entities/media";

export interface MediaRepository {
  getPublicConfig(): Promise<PublicConfig>;
  inspectUrl(url: string, turnstileToken: string | null): Promise<InspectResult>;
  enqueueDownload(sourceUrl: string, formatId: string): Promise<DownloadJob>;
  enqueueBatchDownload(
    sourceUrls: string[],
    formatId: string
  ): Promise<DownloadJob>;
  getJobStatus(jobId: string): Promise<DownloadJob>;
  subscribeToJob(
    jobId: string,
    onUpdate: (job: DownloadJob) => void,
    onError: (message: string) => void
  ): () => void;
  resolveDownloadUrl(downloadUrl: string): string;
}
