import type { DlqSnapshot } from "@/domain/entities/media";
import type { AdminDlqRepository } from "@/domain/repo/AdminDlqRepository";
import { HttpApiClient } from "../datasource/HttpApiClient";
import {
  type DlqListResponseDto,
  mapDlqSnapshot,
} from "../mapper/apiMappers";

interface MessageDto {
  message: string;
}

export class AdminDlqRepositoryImpl implements AdminDlqRepository {
  constructor(private readonly client: HttpApiClient) {}

  async list(adminKey: string, limit = 50): Promise<DlqSnapshot> {
    const dto = await this.client.requestJson<DlqListResponseDto>(
      `/api/v1/admin/dlq?limit=${limit}`,
      { headers: { "X-Admin-Key": adminKey } },
      "admin_list_dlq"
    );
    return mapDlqSnapshot(dto);
  }

  async replayOne(adminKey: string, jobId: string): Promise<string> {
    const dto = await this.client.requestJson<MessageDto>(
      `/api/v1/admin/dlq/${encodeURIComponent(jobId)}/replay`,
      { method: "POST", headers: { "X-Admin-Key": adminKey } },
      "admin_replay_job"
    );
    return dto.message;
  }

  async replayAll(adminKey: string, limit = 100): Promise<string> {
    const dto = await this.client.requestJson<MessageDto>(
      `/api/v1/admin/dlq/replay-all?limit=${limit}`,
      { method: "POST", headers: { "X-Admin-Key": adminKey } },
      "admin_replay_all"
    );
    return dto.message;
  }

  async purgeAll(adminKey: string): Promise<string> {
    const dto = await this.client.requestJson<MessageDto>(
      "/api/v1/admin/dlq",
      { method: "DELETE", headers: { "X-Admin-Key": adminKey } },
      "admin_purge_dlq"
    );
    return dto.message;
  }
}
