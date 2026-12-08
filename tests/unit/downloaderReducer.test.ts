import { describe, expect, it } from "vitest";
import {
  downloaderReducer,
  initialDownloaderState,
} from "@/presentation/downloader/mvi/DownloaderContract";

describe("downloaderReducer (MVI)", () => {
  it("selects default first format per item on INSPECT_SUCCESS and increments turnstileReset", () => {
    const loading = downloaderReducer(initialDownloaderState, {
      type: "INSPECT_LOADING",
    });
    expect(loading.inspecting).toBe(true);

    const next = downloaderReducer(loading, {
      type: "INSPECT_SUCCESS",
      result: {
        sourceUrl: "https://youtube.com/watch?v=1",
        platform: "youtube",
        isMultiVideo: false,
        count: 1,
        items: [
          {
            id: "item-1",
            title: "Test Video",
            sourceUrl: "https://youtube.com/watch?v=1",
            platform: "youtube",
            thumbnailUrl: null,
            author: "Creator",
            durationSeconds: 60,
            formats: [
              {
                formatId: "1080p-mp4",
                qualityLabel: "1080p",
                ext: "mp4",
                hasVideo: true,
                hasAudio: true,
                isWatermarkFree: true,
                filesizeBytes: 5000,
              },
            ],
          },
        ],
      },
    });

    expect(next.inspecting).toBe(false);
    expect(next.selectedFormats["item-1"]).toBe("1080p-mp4");
    expect(next.turnstileReset).toBe(1);
  });

  it("decrements countdown down to zero on COUNTDOWN_TICK", () => {
    let state = downloaderReducer(initialDownloaderState, {
      type: "JOB_STARTED",
      job: {
        jobId: "job-1",
        status: "queued",
        downloadUrl: null,
        filename: null,
        errorMessage: null,
        expiresAt: null,
        stage: "queued",
        progress: 0,
        downloadedBytes: null,
        totalBytes: null,
        uploadBytes: null,
      },
      countdown: 2,
    });

    expect(state.countdownLeft).toBe(2);
    state = downloaderReducer(state, { type: "COUNTDOWN_TICK" });
    expect(state.countdownLeft).toBe(1);
    state = downloaderReducer(state, { type: "COUNTDOWN_TICK" });
    expect(state.countdownLeft).toBe(0);
    state = downloaderReducer(state, { type: "COUNTDOWN_TICK" });
    expect(state.countdownLeft).toBe(0);
  });

  it("populates jobError when JOB_UPDATED transitions to failed", () => {
    const failed = downloaderReducer(initialDownloaderState, {
      type: "JOB_UPDATED",
      job: {
        jobId: "job-err",
        status: "failed",
        downloadUrl: null,
        filename: null,
        errorMessage: "Extractor blocked by upstream",
        expiresAt: null,
        stage: "failed",
        progress: 20,
        downloadedBytes: null,
        totalBytes: null,
        uploadBytes: null,
      },
    });

    expect(failed.jobError).toBe("Extractor blocked by upstream");
  });
});
