import type {
  DownloadJob,
  InspectResult,
  MediaItem,
  PublicConfig,
} from "@/domain/entities/media";

export interface DownloaderState {
  url: string;
  turnstileToken: string | null;
  turnstileReset: number;
  config: PublicConfig;
  inspecting: boolean;
  scanBeamActive: boolean;
  inspectError: string | null;
  inspectResult: InspectResult | null;
  selectedFormats: Record<string, string>;
  selectedItemIds: string[];
  activeJob: DownloadJob | null;
  jobError: string | null;
  countdownLeft: number;
  toastVisible: boolean;
}

export type DownloaderIntent =
  | { type: "URL_CHANGED"; url: string }
  | { type: "CLEAR_URL" }
  | { type: "PASTE_CLIPBOARD" }
  | { type: "TURNSTILE_VERIFIED"; token: string | null }
  | { type: "SUBMIT_INSPECT" }
  | { type: "FORMAT_SELECTED"; itemId: string; formatId: string }
  | { type: "TOGGLE_ITEM_SELECTION"; itemId: string }
  | { type: "TOGGLE_SELECT_ALL" }
  | { type: "START_SINGLE_DOWNLOAD"; item: MediaItem; formatId?: string }
  | { type: "START_BATCH_DOWNLOAD" }
  | { type: "DISMISS_TOAST" };

export type DownloaderAction =
  | DownloaderIntent
  | { type: "CONFIG_LOADED"; config: PublicConfig }
  | { type: "INSPECT_LOADING" }
  | { type: "SCAN_BEAM_FINISHED" }
  | { type: "INSPECT_SUCCESS"; result: InspectResult }
  | { type: "INSPECT_FAILURE"; error: string }
  | { type: "JOB_STARTED"; job: DownloadJob; countdown: number }
  | { type: "JOB_UPDATED"; job: DownloadJob }
  | { type: "JOB_FAILED"; error: string }
  | { type: "COUNTDOWN_TICK" };

export const initialDownloaderState: DownloaderState = {
  url: "",
  turnstileToken: null,
  turnstileReset: 0,
  config: {
    adsEnabled: true,
    countdownSeconds: 5,
    maxFileSizeMb: 500,
    supportedPlatforms: [
      "tiktok",
      "instagram",
      "youtube",
      "facebook",
      "twitter",
      "generic",
    ],
  },
  inspecting: false,
  scanBeamActive: false,
  inspectError: null,
  inspectResult: null,
  selectedFormats: {},
  selectedItemIds: [],
  activeJob: null,
  jobError: null,
  countdownLeft: 0,
  toastVisible: false,
};
