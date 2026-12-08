import type {
  DownloadJob,
  InspectResult,
  PublicConfig,
} from "../entities/media";

export interface MediaRepository {
  getPublicConfig(): Promise<PublicConfig>;
  inspectUrl(url: string, turnstileToken: string | null): Promise<InspectResult>;
  createSingleJob(
    sourceUrl: string,
    formatId: string,
    turnstileToken: string | null
  ): Promise<DownloadJob>;
  createBatchJob(
    sourceUrls: string[],
    turnstileToken: string | null
  ): Promise<DownloadJob>;
  getJob(jobId: string): Promise<DownloadJob>;
  streamJob(
    jobId: string,
    onUpdate: (job: DownloadJob) => void,
    onError: (err: Error) => void
  ): () => void;
}
