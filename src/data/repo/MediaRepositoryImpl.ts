import type {
  DownloadJob,
  InspectResult,
  PublicConfig,
} from "@/domain/entities/media";
import type { MediaRepository } from "@/domain/repo/MediaRepository";
import { HttpApiClient } from "../datasource/HttpApiClient";
import {
  ApiMappers,
  type InspectResponseDto,
  type JobResponseDto,
  type PublicConfigDto,
} from "../mapper/apiMappers";

export class MediaRepositoryImpl implements MediaRepository {
  constructor(private readonly client: HttpApiClient) {}

  async getPublicConfig(): Promise<PublicConfig> {
    try {
      const dto = await this.client.request<PublicConfigDto>("/api/v1/config");
      return ApiMappers.mapPublicConfig(dto);
    } catch {
      return ApiMappers.mapPublicConfig({});
    }
  }

  async inspectUrl(
    url: string,
    turnstileToken: string | null
  ): Promise<InspectResult> {
    const dto = await this.client.request<InspectResponseDto>("/api/v1/inspect", {
      method: "POST",
      body: {
        url,
        turnstile_token: turnstileToken,
      },
    });
    return ApiMappers.mapInspectResult(dto, url);
  }

  async createSingleJob(
    sourceUrl: string,
    formatId: string,
    turnstileToken: string | null
  ): Promise<DownloadJob> {
    const dto = await this.client.request<JobResponseDto>("/api/v1/download", {
      method: "POST",
      body: {
        source_url: sourceUrl,
        format_id: formatId,
        turnstile_token: turnstileToken,
      },
    });
    return ApiMappers.mapDownloadJob(dto, (u) => this.client.resolveUrl(u));
  }

  async createBatchJob(
    sourceUrls: string[],
    turnstileToken: string | null
  ): Promise<DownloadJob> {
    const dto = await this.client.request<JobResponseDto>("/api/v1/download/batch", {
      method: "POST",
      body: {
        source_urls: sourceUrls,
        turnstile_token: turnstileToken,
      },
    });
    return ApiMappers.mapDownloadJob(dto, (u) => this.client.resolveUrl(u));
  }

  async getJob(jobId: string): Promise<DownloadJob> {
    const dto = await this.client.request<JobResponseDto>(
      `/api/v1/status/${encodeURIComponent(jobId)}`
    );
    return ApiMappers.mapDownloadJob(dto, (u) => this.client.resolveUrl(u));
  }

  streamJob(
    jobId: string,
    onUpdate: (job: DownloadJob) => void,
    onError: (err: Error) => void
  ): () => void {
    let stopped = false;
    let pollTimer: ReturnType<typeof setInterval> | null = null;
    let eventSource: EventSource | null = null;

    const cleanup = () => {
      stopped = true;
      if (eventSource) {
        eventSource.close();
        eventSource = null;
      }
      if (pollTimer) {
        clearInterval(pollTimer);
        pollTimer = null;
      }
    };

    const pollOnce = async () => {
      if (stopped) return;
      try {
        const job = await this.getJob(jobId);
        onUpdate(job);
        if (job.status === "ready" || job.status === "failed") {
          cleanup();
        }
      } catch (err) {
        cleanup();
        onError(err instanceof Error ? err : new Error("Polling failed"));
      }
    };

    const startPolling = () => {
      if (stopped || pollTimer) return;
      void pollOnce();
      pollTimer = setInterval(() => {
        void pollOnce();
      }, 1500);
    };

    const handleSsePayload = (rawData: string) => {
      if (stopped) return;
      try {
        const parsed = JSON.parse(rawData) as JobResponseDto;
        const job = ApiMappers.mapDownloadJob(parsed, (u) =>
          this.client.resolveUrl(u)
        );
        onUpdate(job);
        if (job.status === "ready" || job.status === "failed") {
          cleanup();
        }
      } catch {
        // Ignore heartbeat / non-JSON SSE frames
      }
    };

    if (typeof window !== "undefined" && typeof EventSource !== "undefined") {
      try {
        const sseUrl = this.client.resolveUrl(
          `/api/v1/jobs/${encodeURIComponent(jobId)}/events`
        );
        eventSource = new EventSource(sseUrl);

        eventSource.addEventListener("progress", (event) => {
          handleSsePayload((event as MessageEvent).data);
        });

        eventSource.onmessage = (event) => {
          handleSsePayload(event.data);
        };

        eventSource.onerror = () => {
          if (eventSource) {
            eventSource.close();
            eventSource = null;
          }
          startPolling();
        };
      } catch {
        startPolling();
      }
    } else {
      startPolling();
    }

    return cleanup;
  }
}
