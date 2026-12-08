import { describe, expect, it } from "vitest";
import {
  mapDlqSnapshot,
  mapDownloadJob,
  mapInspectResult,
  mapPublicConfig,
} from "@/data/mapper/apiMappers";

describe("apiMappers", () => {
  it("maps PublicConfigDto snake_case fields to camelCase PublicConfig", () => {
    const config = mapPublicConfig({
      ads_enabled: true,
      countdown_seconds: 5,
      max_file_size_mb: 500,
      supported_platforms: ["youtube", "tiktok"],
    });

    expect(config).toEqual({
      adsEnabled: true,
      countdownSeconds: 5,
      maxFileSizeMb: 500,
      supportedPlatforms: ["youtube", "tiktok"],
    });
  });

  it("maps InspectResponseDto and nested formats accurately", () => {
    const result = mapInspectResult({
      source_url: "https://tiktok.com/@demo/video/123",
      platform: "tiktok",
      is_multi_video: false,
      count: 1,
      items: [
        {
          id: "vid-1",
          title: "Demo Clip",
          source_url: "https://tiktok.com/@demo/video/123",
          platform: "tiktok",
          thumbnail_url: null,
          author: "@demo",
          duration_seconds: 15,
          formats: [
            {
              format_id: "mp4-hd",
              quality_label: "1080p",
              ext: "mp4",
              has_video: true,
              has_audio: true,
              is_watermark_free: true,
              filesize_bytes: 2048000,
            },
          ],
        },
      ],
    });

    expect(result.isMultiVideo).toBe(false);
    expect(result.items[0].formats[0]).toEqual({
      formatId: "mp4-hd",
      qualityLabel: "1080p",
      ext: "mp4",
      hasVideo: true,
      hasAudio: true,
      isWatermarkFree: true,
      filesizeBytes: 2048000,
    });
  });

  it("maps DownloadJobDto and DlqListResponseDto cleanly", () => {
    const job = mapDownloadJob({
      job_id: "job-42",
      status: "processing",
      stage: "downloading",
      progress: 64,
      downloaded_bytes: 640,
      total_bytes: 1000,
    });
    expect(job.jobId).toBe("job-42");
    expect(job.progress).toBe(64);
    expect(job.downloadUrl).toBeNull();

    const dlq = mapDlqSnapshot({
      total_count: 1,
      returned_count: 1,
      items: [
        {
          job_id: "job-99",
          job_type: "single",
          source_url: "https://example.com/v",
          format_id: "best",
          error_message: "Timeout",
          replay_count: 2,
        },
      ],
    });
    expect(dlq.totalCount).toBe(1);
    expect(dlq.items[0].replayCount).toBe(2);
  });
});
