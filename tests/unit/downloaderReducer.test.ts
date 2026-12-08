import { describe, expect, it } from "vitest";
import { initialDownloaderState } from "@/presentation/downloader/mvi/DownloaderContract";
import { downloaderReducer } from "@/presentation/downloader/mvi/downloaderReducer";
import { initialConsentState } from "@/presentation/consent/mvi/ConsentContract";
import { consentReducer } from "@/presentation/consent/mvi/consentReducer";

describe("MVI Reducers", () => {
  it("handles Page Scanner multi-select and select-all transitions", () => {
    let state = downloaderReducer(initialDownloaderState, {
      type: "INSPECT_SUCCESS",
      result: {
        sourceUrl: "https://example.com/videos",
        platform: "generic",
        isMultiVideo: true,
        count: 2,
        items: [
          {
            id: "v1",
            title: "One",
            sourceUrl: "https://example.com/1.mp4",
            platform: "generic",
            thumbnailUrl: null,
            author: null,
            durationSeconds: 10,
            formats: [],
          },
          {
            id: "v2",
            title: "Two",
            sourceUrl: "https://example.com/2.mp4",
            platform: "generic",
            thumbnailUrl: null,
            author: null,
            durationSeconds: 20,
            formats: [],
          },
        ],
      },
    });

    state = downloaderReducer(state, {
      type: "TOGGLE_ITEM_SELECTION",
      itemId: "v1",
    });
    expect(state.selectedItemIds).toEqual(["v1"]);

    state = downloaderReducer(state, { type: "TOGGLE_SELECT_ALL" });
    expect(state.selectedItemIds).toEqual(["v1", "v2"]);

    state = downloaderReducer(state, { type: "TOGGLE_SELECT_ALL" });
    expect(state.selectedItemIds).toEqual([]);
  });

  it("updates GDPR consent state cleanly", () => {
    const loaded = consentReducer(initialConsentState, {
      type: "LOADED",
      analytics: true,
      ads: true,
      hasSavedChoice: false,
    });
    expect(loaded.bannerVisible).toBe(true);

    const rejected = consentReducer(loaded, { type: "REJECT_NON_ESSENTIAL" });
    expect(rejected.bannerVisible).toBe(false);
    expect(rejected.analytics).toBe(false);
    expect(rejected.ads).toBe(false);
  });
});
