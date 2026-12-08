export interface ConsentState {
  initialized: boolean;
  bannerVisible: boolean;
  modalOpen: boolean;
  analytics: boolean;
  ads: boolean;
}

export type ConsentIntent =
  | { type: "OPEN_PREFERENCES" }
  | { type: "CLOSE_PREFERENCES" }
  | { type: "TOGGLE_ANALYTICS" }
  | { type: "TOGGLE_ADS" }
  | { type: "ACCEPT_ALL" }
  | { type: "REJECT_NON_ESSENTIAL" }
  | { type: "SAVE_CUSTOM" };

export type ConsentAction =
  | ConsentIntent
  | { type: "LOADED"; analytics: boolean; ads: boolean; hasSavedChoice: boolean };

export const initialConsentState: ConsentState = {
  initialized: false,
  bannerVisible: false,
  modalOpen: false,
  analytics: true,
  ads: true,
};
