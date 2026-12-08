import type { DlqSnapshot } from "../entities/admin";
import { DomainError } from "../errors/DomainError";
import type { AdminDlqRepository } from "../repo/AdminDlqRepository";

export class ManageDlqUseCase {
  constructor(private readonly adminRepo: AdminDlqRepository) {}

  private requireKey(adminKey: string): string {
    const trimmed = adminKey.trim();
    if (!trimmed) {
      throw new DomainError(
        "Admin key is required.",
        "UNAUTHORIZED",
        401
      );
    }
    return trimmed;
  }

  async load(adminKey: string, limit = 50): Promise<DlqSnapshot> {
    return this.adminRepo.getDlq(this.requireKey(adminKey), limit);
  }

  async replay(adminKey: string, jobId: string): Promise<void> {
    await this.adminRepo.replayJob(this.requireKey(adminKey), jobId);
  }

  async purge(adminKey: string): Promise<number> {
    return this.adminRepo.purgeDlq(this.requireKey(adminKey));
  }
}
