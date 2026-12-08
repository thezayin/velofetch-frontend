import type { InspectResult, PublicConfig } from "../entities/media";
import { DomainError } from "../errors/DomainError";
import type { MediaRepository } from "../repo/MediaRepository";

export interface InspectUrlUseCase {
  loadConfig(): Promise<PublicConfig>;
  execute(url: string, turnstileToken: string | null): Promise<InspectResult>;
}

export class InspectUrlUseCaseImpl implements InspectUrlUseCase {
  constructor(private readonly mediaRepo: MediaRepository) {}

  loadConfig(): Promise<PublicConfig> {
    return this.mediaRepo.getPublicConfig();
  }

  async execute(
    url: string,
    turnstileToken: string | null
  ): Promise<InspectResult> {
    const trimmed = url.trim();
    if (!trimmed) {
      throw new DomainError("INVALID_INPUT", "Please paste a valid media URL.");
    }
    return this.mediaRepo.inspectUrl(trimmed, turnstileToken);
  }
}
