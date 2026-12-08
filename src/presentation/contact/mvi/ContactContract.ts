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
  | { type: "SUBMIT_CONTACT" }
  | { type: "RESET_CONTACT" };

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
