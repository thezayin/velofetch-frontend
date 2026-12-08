import type {
  DownloadHistoryItem,
  DownloadJob,
  MediaItem,
} from "../entities/media";
import type { HistoryRepository } from "../repo/HistoryRepository";
import type { MediaRepository } from "../repo/MediaRepository";

export interface ManageDownloadUseCase {
  startSingle(item: MediaItem, formatId: string): Promise<DownloadJob>;
  startBatch(items: MediaItem[], formatId: string): Promise<DownloadJob>;
  observeJob(
    jobId: string,
    meta: MediaItem | null,
    onUpdate: (job: DownloadJob) => void,
    onHistorySaved: (history: DownloadHistoryItem[]) => void,
    onError: (message: string) => void
  ): () => void;
  recordCompleted(
    meta: MediaItem,
    job: DownloadJob
  ): DownloadHistoryItem[];
  resolveDownloadUrl(rawUrl: string): string;
  getHistory(): DownloadHistoryItem[];
  clearHistory(): void;
}

export class ManageDownloadUseCaseImpl implements ManageDownloadUseCase {
  constructor(
    private readonly mediaRepo: MediaRepository,
    private readonly historyRepo: HistoryRepository
  ) {}

  startSingle(item: MediaItem, formatId: string): Promise<DownloadJob> {
    return this.mediaRepo.enqueueDownload(item.sourceUrl, formatId);
  }

  startBatch(items: MediaItem[], formatId: string): Promise<DownloadJob> {
    const urls = items.map((i) => i.sourceUrl);
    return this.mediaRepo.enqueueBatchDownload(urls, formatId);
  }

  observeJob(
    jobId: string,
    meta: MediaItem | null,
    onUpdate: (job: DownloadJob) => void,
    onHistorySaved: (history: DownloadHistoryItem[]) => void,
    onError: (message: string) => void
  ): () => void {
    return this.mediaRepo.subscribeToJob(
      jobId,
      (job) => {
        onUpdate(job);
        if (job.status === "ready" && meta) {
          onHistorySaved(this.recordCompleted(meta, job));
        }
      },
      onError
    );
  }

  recordCompleted(meta: MediaItem, job: DownloadJob): DownloadHistoryItem[] {
    return this.historyRepo.save({
      title: meta.title,
      platform: meta.platform,
      sourceUrl: meta.sourceUrl,
      thumbnailUrl: meta.thumbnailUrl,
      filename: job.filename,
    });
  }

  resolveDownloadUrl(rawUrl: string): string {
    return this.mediaRepo.resolveDownloadUrl(rawUrl);
  }

  getHistory(): DownloadHistoryItem[] {
    return this.historyRepo.getAll();
  }

  clearHistory(): void {
    this.historyRepo.clear();
  }
}
