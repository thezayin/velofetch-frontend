import type { DownloadHistoryItem } from "../entities/media";

export interface HistoryRepository {
  getAll(): DownloadHistoryItem[];
  save(
    entry: Omit<DownloadHistoryItem, "id" | "createdAt">
  ): DownloadHistoryItem[];
  clear(): void;
}
