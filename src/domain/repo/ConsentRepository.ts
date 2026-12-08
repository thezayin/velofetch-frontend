import type { GdprPreferences } from "../entities/consent";

export interface ConsentRepository {
  loadConsent(): GdprPreferences | null;
  saveConsent(prefs: GdprPreferences): void;
}
