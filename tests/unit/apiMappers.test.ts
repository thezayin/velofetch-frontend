import { describe, expect, it } from "vitest";
import { ApiMappers } from "@/data/mapper/apiMappers";

describe("ApiMappers", () => {
  it("maps single video inspection DTO into domain InspectResult", () => {
    const result = ApiMappers.mapInspectResult(
      {
        source_url: "https://www.tiktok.com/@creator/video/123",
        platform: "tiktok",
        title: "Shibuya Night Walk",
        duration_seconds: 34,
        formats: [
          {
            format_id: "hd-clean",
            quality_label: "1080p Full HD",
            ext: "mp4",
            has_video: true,
            has_audio: true,
            is_watermark_free: true,
            filesize_bytes: 19293798,
          },
        ],
      },
      "https://www.tiktok.com/@creator/video/123"
    );

    expect(result.platform).toBe("tiktok");
    expect(result.isMultiVideo).toBe(false);
    expect(result.items).toHaveLength(1);
    expect(result.items[0].formats[0].isWatermarkFree).toBe(true);
  });

  it("maps multi-video webpage scan DTO into Page Scanner items", () => {
    const result = ApiMappers.mapInspectResult(
      {
        source_url: "https://example.com/gallery",
        platform: "generic",
        is_multi_video: true,
        count: 2,
        items: [
          { id: "v1", title: "Clip One", source_url: "https://example.com/1.mp4" },
          { id: "v2", title: "Clip Two", source_url: "https://example.com/2.mp4" },
        ],
      },
      "https://example.com/gallery"
    );

    expect(result.isMultiVideo).toBe(true);
    expect(result.items).toHaveLength(2);
    expect(result.items[1].title).toBe("Clip Two");
  });

  it("resolves relative job download URLs against API base", () => {
    const job = ApiMappers.mapDownloadJob(
      {
        job_id: "job-99",
        status: "ready",
        download_url: "/api/v1/files/job-99.mp4",
        filename: "clip.mp4",
      },
      (raw) => `https://api.velofetch.app${raw}`
    );

    expect(job.status).toBe("ready");
    expect(job.downloadUrl).toBe("https://api.velofetch.app/api/v1/files/job-99.mp4");
  });
});
