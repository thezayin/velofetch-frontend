import {
  initialDownloaderState,
  type DownloaderAction,
  type DownloaderState,
} from "./DownloaderContract";

export function downloaderReducer(
  state: DownloaderState = initialDownloaderState,
  action: DownloaderAction
): DownloaderState {
  switch (action.type) {
    case "URL_CHANGED":
      return { ...state, url: action.url, inspectError: null };

    case "CLEAR_URL":
      return {
        ...state,
        url: "",
        inspectError: null,
        inspectResult: null,
        selectedItemIds: [],
        activeJob: null,
        jobError: null,
        toastVisible: false,
      };

    case "TURNSTILE_VERIFIED":
      return { ...state, turnstileToken: action.token };

    case "CONFIG_LOADED":
      return { ...state, config: action.config };

    case "INSPECT_LOADING":
      return {
        ...state,
        inspecting: true,
        scanBeamActive: true,
        inspectError: null,
        inspectResult: null,
        selectedItemIds: [],
        activeJob: null,
        jobError: null,
      };

    case "SCAN_BEAM_FINISHED":
      return { ...state, scanBeamActive: false };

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
        selectedItemIds: [],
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

    case "TOGGLE_ITEM_SELECTION": {
      const exists = state.selectedItemIds.includes(action.itemId);
      const next = exists
        ? state.selectedItemIds.filter((id) => id !== action.itemId)
        : [...state.selectedItemIds, action.itemId];
      return { ...state, selectedItemIds: next };
    }

    case "TOGGLE_SELECT_ALL": {
      const allIds = state.inspectResult?.items.map((item) => item.id) ?? [];
      const allSelected =
        allIds.length > 0 && state.selectedItemIds.length === allIds.length;
      return {
        ...state,
        selectedItemIds: allSelected ? [] : allIds,
      };
    }

    case "JOB_STARTED":
      return {
        ...state,
        activeJob: action.job,
        jobError: null,
        countdownLeft: action.countdown,
        toastVisible: true,
      };

    case "JOB_UPDATED":
      return {
        ...state,
        activeJob: action.job,
        toastVisible: true,
        jobError:
          action.job.status === "failed"
            ? action.job.errorMessage || "Download failed."
            : state.jobError,
      };

    case "JOB_FAILED":
      return {
        ...state,
        jobError: action.error,
        toastVisible: true,
      };

    case "COUNTDOWN_TICK":
      return {
        ...state,
        countdownLeft: state.countdownLeft > 1 ? state.countdownLeft - 1 : 0,
      };

    case "DISMISS_TOAST":
      return { ...state, toastVisible: false };

    default:
      return state;
  }
}
