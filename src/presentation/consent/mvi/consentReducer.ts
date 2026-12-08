import {
  initialConsentState,
  type ConsentAction,
  type ConsentState,
} from "./ConsentContract";

export function consentReducer(
  state: ConsentState = initialConsentState,
  action: ConsentAction
): ConsentState {
  switch (action.type) {
    case "LOADED":
      return {
        ...state,
        initialized: true,
        analytics: action.analytics,
        ads: action.ads,
        bannerVisible: !action.hasSavedChoice,
      };
    case "OPEN_PREFERENCES":
      return { ...state, modalOpen: true };
    case "CLOSE_PREFERENCES":
      return { ...state, modalOpen: false };
    case "TOGGLE_ANALYTICS":
      return { ...state, analytics: !state.analytics };
    case "TOGGLE_ADS":
      return { ...state, ads: !state.ads };
    case "ACCEPT_ALL":
      return {
        ...state,
        analytics: true,
        ads: true,
        bannerVisible: false,
        modalOpen: false,
      };
    case "REJECT_NON_ESSENTIAL":
      return {
        ...state,
        analytics: false,
        ads: false,
        bannerVisible: false,
        modalOpen: false,
      };
    case "SAVE_CUSTOM":
      return {
        ...state,
        bannerVisible: false,
        modalOpen: false,
      };
    default:
      return state;
  }
}
