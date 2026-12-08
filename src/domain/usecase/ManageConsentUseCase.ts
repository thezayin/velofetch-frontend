import type { GdprPreferences } from "../entities/consent";
import type { ConsentRepository } from "../repo/ConsentRepository";

export class ManageConsentUseCase {
  constructor(private readonly consentRepo: ConsentRepository) {}

  load(): GdprPreferences | null {
    return this.consentRepo.loadConsent();
  }

  save(analytics: boolean, ads: boolean): GdprPreferences {
    const prefs: GdprPreferences = {
      essential: true,
      analytics,
      ads,
      updatedAt: Date.now(),
    };
    this.consentRepo.saveConsent(prefs);
    return prefs;
  }
}
