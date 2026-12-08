import type {
  DownloadJob,
  InspectResult,
  PublicConfig,
} from "@/domain/entities/media";
import type { MediaRepository } from "@/domain/repo/MediaRepository";
import { API_BASE_URL, HttpApiClient } from "../datasource/HttpApiClient";
import { trackEvent } from "../datasource/telemetry";
import {
  type DownloadJobDto,
  type InspectResponseDto,
  mapDownloadJob,
  mapInspectResult,
  mapPublicConfig,
  type PublicConfigDto,
} from "../mapper/apiMappers";

export class MediaRepositoryImpl implements MediaRepository {
  constructor(private readonly client: HttpApiClient) {}

  async getPublicConfig(): Promise<PublicConfig> {
    const dto = await this.client.requestJson<PublicConfigDto>(
      "/api/v1/config",
      undefined,
      "get_config"
    );
    return mapPublicConfig(dto);
  }

  async inspectUrl(
    url: string,
    turnstileToken: string | null
  ): Promise<InspectResult> {
    const dto = await this.client.requestJson<InspectResponseDto>(
      "/api/v1/inspect",
      {
        method: "POST",
        body: JSON.stringify({
          url,
          turnstile_token: turnstileToken,
        }),
      },
      "inspect_url"
    );
    return mapInspectResult(dto);
  }

  async enqueueDownload(
    sourceUrl: string,
    formatId: string
  ): Promise<DownloadJob> {
    const dto = await this.client.requestJson<DownloadJobDto>(
      "/api/v1/download",
      {
        method: "POST",
        body: JSON.stringify({
          source_url: sourceUrl,
          format_id: formatId,
        }),
      },
      "enqueue_download"
    );
    return mapDownloadJob(dto);
  }

  async enqueueBatchDownload(
    sourceUrls: string[],
    formatId: string
  ): Promise<DownloadJob> {
    const dto = await this.client.requestJson<DownloadJobDto>(
      "/api/v1/download/batch",
      {
        method: "POST",
        body: JSON.stringify({
          source_urls: sourceUrls,
          format_id: formatId,
        }),
      },
      "enqueue_batch_download"
    );
    return mapDownloadJob(dto);
  }

  async getJobStatus(jobId: string): Promise<DownloadJob> {
    const dto = await this.client.requestJson<DownloadJobDto>(
      `/api/v1/status/${encodeURIComponent(jobId)}`,
      undefined,
      "poll_job_status"
    );
    return mapDownloadJob(dto);
  }

  subscribeToJob(
    jobId: string,
    onUpdate: (job: DownloadJob) => void,
    onError: (message: string) => void
  ): () => void {
    let closed = false;
    let pollTimer: ReturnType<typeof setInterval> | null = null;
    const eventSource = new EventSource(
      `${API_BASE_URL}/api/v1/jobs/${encodeURIComponent(jobId)}/events`
    );

    const stopAll = () => {
      closed = true;
      eventSource.close();
      if (pollTimer) {
        clearInterval(pollTimer);
        pollTimer = null;
      }
    };

    const handleJob = (job: DownloadJob) => {
      if (closed) return;
      onUpdate(job);
      if (job.status === "ready" || job.status === "failed") {
        stopAll();
      }
    };

    const startPollingFallback = () => {
      if (closed || pollTimer) return;
      trackEvent({ event: "sse_fallback_to_poll", meta: { jobId } });
      pollTimer = setInterval(async () => {
        if (closed) return;
        try {
          const latest = await this.getJobStatus(jobId);
          handleJob(latest);
        } catch (err) {
          if (!closed) {
            stopAll();
            onError(
              err instanceof Error ? err.message : "Failed to poll job status."
            );
          }
        }
      }, 1500);
    };

    eventSource.addEventListener("progress", (evt) => {
      try {
        const parsed = JSON.parse((evt as MessageEvent).data) as DownloadJobDto;
        handleJob(mapDownloadJob(parsed));
      } catch {
        // ignore malformed SSE frame
      }
    });

    eventSource.onerror = () => {
      eventSource.close();
      startPollingFallback();
    };

    return stopAll;
  }

  resolveDownloadUrl(downloadUrl: string): string {
    if (/^https?:\/\//i.test(downloadUrl)) return downloadUrl;
    return `${API_BASE_URL}${downloadUrl.startsWith("/") ? "" : "/"}${downloadUrl}`;
  }
}
