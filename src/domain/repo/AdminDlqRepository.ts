import type { DlqSnapshot } from "../entities/admin";

export interface AdminDlqRepository {
  getDlq(adminKey: string, limit?: number): Promise<DlqSnapshot>;
  replayJob(adminKey: string, jobId: string): Promise<void>;
  purgeDlq(adminKey: string): Promise<number>;
}
