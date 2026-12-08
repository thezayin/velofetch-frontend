import type { InspectResult, Platform, PublicConfig } from "../entities/media";
import { DomainError } from "../errors/DomainError";
import type { MediaRepository } from "../repo/MediaRepository";

export class InspectUrlUseCase {
  constructor(private readonly mediaRepo: MediaRepository) {}

  static detectPlatform(rawUrl: string): Platform {
    const lower = rawUrl.trim().toLowerCase();
    if (lower.includes("tiktok.com")) return "tiktok";
    if (lower.includes("instagram.com") || lower.includes("instagr.am")) {
      return "instagram";
    }
    if (lower.includes("youtube.com") || lower.includes("youtu.be")) {
      return "youtube";
    }
    if (lower.includes("facebook.com") || lower.includes("fb.watch")) {
      return "facebook";
    }
    if (lower.includes("twitter.com") || lower.includes("x.com")) {
      return "twitter";
    }
    return "generic";
  }

  static normalizeUrl(rawUrl: string): string {
    const trimmed = rawUrl.trim();
    if (!trimmed) {
      throw new DomainError(
        "Please paste a valid video or webpage URL.",
        "VALIDATION_ERROR",
        400
      );
    }
    const candidate = /^https?:\/\//i.test(trimmed)
      ? trimmed
      : `https://${trimmed}`;
    try {
      const parsed = new URL(candidate);
      if (!parsed.hostname || !parsed.hostname.includes(".")) {
        throw new Error("Invalid host");
      }
      return parsed.toString();
    } catch {
      throw new DomainError(
        "Please enter a valid public URL (e.g., https://www.youtube.com/watch?v=...).",
        "VALIDATION_ERROR",
        400
      );
    }
  }

  async loadConfig(): Promise<PublicConfig> {
    return this.mediaRepo.getPublicConfig();
  }

  async execute(
    rawUrl: string,
    turnstileToken: string | null
  ): Promise<InspectResult> {
    const normalized = InspectUrlUseCase.normalizeUrl(rawUrl);
    return this.mediaRepo.inspectUrl(normalized, turnstileToken);
  }
}
