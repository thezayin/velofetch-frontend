import type { DlqSnapshot } from "@/domain/entities/admin";
import type { AdminDlqRepository } from "@/domain/repo/AdminDlqRepository";
import { HttpApiClient } from "../datasource/HttpApiClient";
import { ApiMappers, type DlqSnapshotDto } from "../mapper/apiMappers";

export class AdminDlqRepositoryImpl implements AdminDlqRepository {
  constructor(private readonly client: HttpApiClient) {}

  async getDlq(adminKey: string, limit = 50): Promise<DlqSnapshot> {
    const dto = await this.client.request<DlqSnapshotDto>(
      `/api/v1/admin/dlq?limit=${encodeURIComponent(String(limit))}`,
      {
        headers: { "X-Admin-Key": adminKey },
      }
    );
    return ApiMappers.mapDlqSnapshot(dto);
  }

  async replayJob(adminKey: string, jobId: string): Promise<void> {
    await this.client.request<void>(
      `/api/v1/admin/dlq/${encodeURIComponent(jobId)}/replay`,
      {
        method: "POST",
        headers: { "X-Admin-Key": adminKey },
      }
    );
  }

  async purgeDlq(adminKey: string): Promise<number> {
    const res = await this.client.request<{ purged_count?: number }>(
      "/api/v1/admin/dlq",
      {
        method: "DELETE",
        headers: { "X-Admin-Key": adminKey },
      }
    );
    return res?.purged_count ?? 0;
  }
}
