import {
  initialAdminDlqState,
  type AdminDlqAction,
  type AdminDlqState,
} from "./AdminDlqContract";

export function adminDlqReducer(
  state: AdminDlqState = initialAdminDlqState,
  action: AdminDlqAction
): AdminDlqState {
  switch (action.type) {
    case "ADMIN_KEY_CHANGED":
      return { ...state, adminKey: action.adminKey, error: null };
    case "LOADING":
      return { ...state, loading: true, error: null, notice: null };
    case "LOADED":
      return {
        ...state,
        loading: false,
        snapshot: action.snapshot,
        notice: action.notice ?? null,
      };
    case "FAILURE":
      return { ...state, loading: false, error: action.error };
    default:
      return state;
  }
}
