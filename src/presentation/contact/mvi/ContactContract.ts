export interface ContactState {
  name: string;
  email: string;
  message: string;
  gdprConsent: boolean;
  turnstileToken: string | null;
  submitting: boolean;
  error: string | null;
  referenceId: string | null;
}

export type ContactIntent =
  | { type: "FIELD_CHANGED"; field: "name" | "email" | "message"; value: string }
  | { type: "CONSENT_CHANGED"; checked: boolean }
  | { type: "TURNSTILE_VERIFIED"; token: string | null }
  | { type: "SUBMIT_CONTACT" };

export type ContactAction =
  | ContactIntent
  | { type: "SUBMIT_LOADING" }
  | { type: "SUBMIT_SUCCESS"; referenceId: string }
  | { type: "SUBMIT_FAILURE"; error: string };

export const initialContactState: ContactState = {
  name: "",
  email: "",
  message: "",
  gdprConsent: false,
  turnstileToken: null,
  submitting: false,
  error: null,
  referenceId: null,
};

export function contactReducer(
  state: ContactState,
  action: ContactAction
): ContactState {
  switch (action.type) {
    case "FIELD_CHANGED":
      return { ...state, [action.field]: action.value };
    case "CONSENT_CHANGED":
      return { ...state, gdprConsent: action.checked };
    case "TURNSTILE_VERIFIED":
      return { ...state, turnstileToken: action.token };
    case "SUBMIT_LOADING":
      return { ...state, submitting: true, error: null, referenceId: null };
    case "SUBMIT_SUCCESS":
      return {
        ...state,
        submitting: false,
        referenceId: action.referenceId,
        name: "",
        email: "",
        message: "",
        gdprConsent: false,
      };
    case "SUBMIT_FAILURE":
      return { ...state, submitting: false, error: action.error };
    default:
      return state;
  }
}
