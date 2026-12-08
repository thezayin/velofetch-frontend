import type { DlqSnapshot } from "@/domain/entities/admin";

export interface AdminDlqState {
  adminKey: string;
  loading: boolean;
  error: string | null;
  notice: string | null;
  snapshot: DlqSnapshot | null;
}

export type AdminDlqIntent =
  | { type: "ADMIN_KEY_CHANGED"; adminKey: string }
  | { type: "LOAD_DLQ" }
  | { type: "REPLAY_JOB"; jobId: string }
  | { type: "PURGE_DLQ" };

export type AdminDlqAction =
  | AdminDlqIntent
  | { type: "LOADING" }
  | { type: "LOADED"; snapshot: DlqSnapshot; notice?: string | null }
  | { type: "FAILURE"; error: string };

export const initialAdminDlqState: AdminDlqState = {
  adminKey: "",
  loading: false,
  error: null,
  notice: null,
  snapshot: null,
};
