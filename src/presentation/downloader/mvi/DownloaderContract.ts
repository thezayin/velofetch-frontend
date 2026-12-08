import type {
  DownloadHistoryItem,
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
  inspectError: string | null;
  inspectResult: InspectResult | null;
  selectedFormats: Record<string, string>;
  activeJob: DownloadJob | null;
  jobError: string | null;
  countdownLeft: number;
  history: DownloadHistoryItem[];
}

export type DownloaderIntent =
  | { type: "URL_CHANGED"; url: string }
  | { type: "TURNSTILE_VERIFIED"; token: string | null }
  | { type: "PASTE_CLIPBOARD" }
  | { type: "SUBMIT_INSPECT" }
  | { type: "FORMAT_SELECTED"; itemId: string; formatId: string }
  | { type: "START_SINGLE_DOWNLOAD"; item: MediaItem }
  | { type: "START_BATCH_DOWNLOAD" }
  | { type: "SELECT_HISTORY_ITEM"; sourceUrl: string }
  | { type: "CLEAR_HISTORY" };

export type DownloaderAction =
  | DownloaderIntent
  | { type: "CONFIG_LOADED"; config: PublicConfig }
  | { type: "HISTORY_LOADED"; history: DownloadHistoryItem[] }
  | { type: "INSPECT_LOADING" }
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
  inspectError: null,
  inspectResult: null,
  selectedFormats: {},
  activeJob: null,
  jobError: null,
  countdownLeft: 0,
  history: [],
};

export function downloaderReducer(
  state: DownloaderState,
  action: DownloaderAction
): DownloaderState {
  switch (action.type) {
    case "URL_CHANGED":
      return { ...state, url: action.url };
    case "TURNSTILE_VERIFIED":
      return { ...state, turnstileToken: action.token };
    case "CONFIG_LOADED":
      return { ...state, config: action.config };
    case "HISTORY_LOADED":
      return { ...state, history: action.history };
    case "INSPECT_LOADING":
      return {
        ...state,
        inspecting: true,
        inspectError: null,
        inspectResult: null,
        activeJob: null,
        jobError: null,
      };
    case "INSPECT_SUCCESS": {
      const defaults: Record<string, string> = {};
      for (const item of action.result.items) {
        defaults[item.id] =
          item.formats[0]?.formatId || "bestvideo+bestaudio/best";
      }
      return {
        ...state,
        inspecting: false,
        inspectResult: action.result,
        selectedFormats: defaults,
        turnstileReset: state.turnstileReset + 1,
      };
    }
    case "INSPECT_FAILURE":
      return {
        ...state,
        inspecting: false,
        inspectError: action.error,
        turnstileReset: state.turnstileReset + 1,
      };
    case "FORMAT_SELECTED":
      return {
        ...state,
        selectedFormats: {
          ...state.selectedFormats,
          [action.itemId]: action.formatId,
        },
      };
    case "JOB_STARTED":
      return {
        ...state,
        activeJob: action.job,
        jobError: null,
        countdownLeft: action.countdown,
      };
    case "JOB_UPDATED":
      return {
        ...state,
        activeJob: action.job,
        jobError:
          action.job.status === "failed"
            ? action.job.errorMessage || "Download failed."
            : state.jobError,
      };
    case "JOB_FAILED":
      return { ...state, jobError: action.error };
    case "COUNTDOWN_TICK":
      return {
        ...state,
        countdownLeft: state.countdownLeft > 1 ? state.countdownLeft - 1 : 0,
      };
    case "SELECT_HISTORY_ITEM":
      return { ...state, url: action.sourceUrl };
    case "CLEAR_HISTORY":
      return { ...state, history: [] };
    default:
      return state;
  }
}
