import type { DlqSnapshot } from "../entities/media";

export interface AdminDlqRepository {
  list(adminKey: string, limit?: number): Promise<DlqSnapshot>;
  replayOne(adminKey: string, jobId: string): Promise<string>;
  replayAll(adminKey: string, limit?: number): Promise<string>;
  purgeAll(adminKey: string): Promise<string>;
}
