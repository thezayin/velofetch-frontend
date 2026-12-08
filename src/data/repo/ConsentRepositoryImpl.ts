import type { GdprPreferences } from "@/domain/entities/consent";
import type { ConsentRepository } from "@/domain/repo/ConsentRepository";

const STORAGE_KEY = "velofetch_gdpr_consent_v2";

export class ConsentRepositoryImpl implements ConsentRepository {
  loadConsent(): GdprPreferences | null {
    if (typeof window === "undefined") return null;
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) return null;
      const parsed = JSON.parse(raw) as Partial<GdprPreferences>;
      return {
        essential: true,
        analytics: Boolean(parsed.analytics),
        ads: Boolean(parsed.ads),
        updatedAt: typeof parsed.updatedAt === "number" ? parsed.updatedAt : Date.now(),
      };
    } catch {
      return null;
    }
  }

  saveConsent(prefs: GdprPreferences): void {
    if (typeof window === "undefined") return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(prefs));
    } catch {
      // Ignore storage quota / private mode failures
    }
  }
}
