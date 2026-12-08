import type { DownloadJob, MediaItem } from "../entities/media";
import { DomainError } from "../errors/DomainError";
import type { MediaRepository } from "../repo/MediaRepository";

export class ManageDownloadUseCase {
  constructor(private readonly mediaRepo: MediaRepository) {}

  async startSingle(
    item: MediaItem,
    formatId: string,
    turnstileToken: string | null
  ): Promise<DownloadJob> {
    const chosenFormat =
      formatId || item.formats[0]?.formatId || "bestvideo+bestaudio/best";
    return this.mediaRepo.createSingleJob(
      item.sourceUrl,
      chosenFormat,
      turnstileToken
    );
  }

  async startBatch(
    items: MediaItem[],
    selectedIds: ReadonlySet<string>,
    turnstileToken: string | null
  ): Promise<DownloadJob> {
    const chosen =
      selectedIds.size > 0
        ? items.filter((item) => selectedIds.has(item.id))
        : items;

    if (chosen.length === 0) {
      throw new DomainError(
        "Select at least one video to download.",
        "VALIDATION_ERROR",
        400
      );
    }

    const urls = chosen.map((item) => item.sourceUrl);
    return this.mediaRepo.createBatchJob(urls, turnstileToken);
  }

  watchJob(
    jobId: string,
    onUpdate: (job: DownloadJob) => void,
    onError: (err: Error) => void
  ): () => void {
    return this.mediaRepo.streamJob(jobId, onUpdate, onError);
  }
}
