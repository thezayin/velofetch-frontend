import type { DlqSnapshot } from "@/domain/entities/media";

export interface AdminDlqState {
  adminKeyInput: string;
  activeKey: string;
  snapshot: DlqSnapshot | null;
  loading: boolean;
  notice: string | null;
  error: string | null;
}

export type AdminDlqIntent =
  | { type: "KEY_INPUT_CHANGED"; value: string }
  | { type: "LOAD_DLQ"; overrideKey?: string }
  | { type: "REPLAY_ONE"; jobId: string }
  | { type: "REPLAY_ALL" }
  | { type: "PURGE_ALL" };

export type AdminDlqAction =
  | AdminDlqIntent
  | { type: "LOADING" }
  | { type: "LOAD_SUCCESS"; key: string; snapshot: DlqSnapshot }
  | { type: "ACTION_NOTICE"; notice: string }
  | { type: "FAILURE"; error: string };

export const initialAdminDlqState: AdminDlqState = {
  adminKeyInput: "",
  activeKey: "",
  snapshot: null,
  loading: false,
  notice: null,
  error: null,
};

export function adminDlqReducer(
  state: AdminDlqState,
  action: AdminDlqAction
): AdminDlqState {
  switch (action.type) {
    case "KEY_INPUT_CHANGED":
      return { ...state, adminKeyInput: action.value };
    case "LOADING":
      return { ...state, loading: true, error: null };
    case "LOAD_SUCCESS":
      return {
        ...state,
        loading: false,
        activeKey: action.key,
        adminKeyInput: action.key,
        snapshot: action.snapshot,
        error: null,
      };
    case "ACTION_NOTICE":
      return { ...state, notice: action.notice };
    case "FAILURE":
      return { ...state, loading: false, error: action.error };
    default:
      return state;
  }
}
