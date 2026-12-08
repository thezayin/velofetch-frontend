import {
  initialContactState,
  type ContactAction,
  type ContactState,
} from "./ContactContract";

export function contactReducer(
  state: ContactState = initialContactState,
  action: ContactAction
): ContactState {
  switch (action.type) {
    case "FIELD_CHANGED":
      return { ...state, [action.field]: action.value, error: null };
    case "CONSENT_CHANGED":
      return { ...state, gdprConsent: action.checked, error: null };
    case "TURNSTILE_VERIFIED":
      return { ...state, turnstileToken: action.token };
    case "SUBMIT_LOADING":
      return { ...state, submitting: true, error: null };
    case "SUBMIT_SUCCESS":
      return {
        ...initialContactState,
        referenceId: action.referenceId,
      };
    case "SUBMIT_FAILURE":
      return { ...state, submitting: false, error: action.error };
    case "RESET_CONTACT":
      return initialContactState;
    default:
      return state;
  }
}
