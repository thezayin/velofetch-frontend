import type { DownloadHistoryItem } from "@/domain/entities/media";
import type { HistoryRepository } from "@/domain/repo/HistoryRepository";

const STORAGE_KEY = "velofetch_recent_downloads_v1";
const MAX_ITEMS = 12;

export class HistoryRepositoryImpl implements HistoryRepository {
  getAll(): DownloadHistoryItem[] {
    if (typeof window === "undefined") return [];
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }

  save(
    entry: Omit<DownloadHistoryItem, "id" | "createdAt">
  ): DownloadHistoryItem[] {
    if (typeof window === "undefined") return [];
    const next: DownloadHistoryItem = {
      ...entry,
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      createdAt: new Date().toISOString(),
    };
    const existing = this.getAll().filter(
      (item) => item.sourceUrl !== entry.sourceUrl
    );
    const updated = [next, ...existing].slice(0, MAX_ITEMS);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    } catch {
      // ignore storage quota errors
    }
    return updated;
  }

  clear(): void {
    if (typeof window === "undefined") return;
    window.localStorage.removeItem(STORAGE_KEY);
  }
}
