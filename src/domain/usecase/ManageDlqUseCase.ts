import type { DlqSnapshot } from "../entities/media";
import { DomainError } from "../errors/DomainError";
import type { AdminDlqRepository } from "../repo/AdminDlqRepository";

export interface ManageDlqUseCase {
  list(adminKey: string): Promise<DlqSnapshot>;
  replayOne(adminKey: string, jobId: string): Promise<string>;
  replayAll(adminKey: string): Promise<string>;
  purgeAll(adminKey: string): Promise<string>;
}

export class ManageDlqUseCaseImpl implements ManageDlqUseCase {
  constructor(private readonly dlqRepo: AdminDlqRepository) {}

  private ensureKey(adminKey: string): string {
    const trimmed = adminKey.trim();
    if (!trimmed) {
      throw new DomainError("UNAUTHORIZED", "Admin key is required.", 401);
    }
    return trimmed;
  }

  async list(adminKey: string): Promise<DlqSnapshot> {
    return this.dlqRepo.list(this.ensureKey(adminKey));
  }

  async replayOne(adminKey: string, jobId: string): Promise<string> {
    return this.dlqRepo.replayOne(this.ensureKey(adminKey), jobId);
  }

  async replayAll(adminKey: string): Promise<string> {
    return this.dlqRepo.replayAll(this.ensureKey(adminKey));
  }

  async purgeAll(adminKey: string): Promise<string> {
    return this.dlqRepo.purgeAll(this.ensureKey(adminKey));
  }
}
