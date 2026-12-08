"use client";

import { useCallback, useEffect, useReducer } from "react";
import { container } from "@/di/container";
import { toUserMessage } from "@/domain/errors/DomainError";
import {
  type AdminDlqIntent,
  adminDlqReducer,
  initialAdminDlqState,
} from "./AdminDlqContract";

export function useAdminDlqMvi() {
  const [state, rawDispatch] = useReducer(
    adminDlqReducer,
    initialAdminDlqState
  );

  const loadSnapshot = useCallback(async (key: string) => {
    rawDispatch({ type: "LOADING" });
    try {
      const snapshot = await container.manageDlqUseCase.list(key);
      sessionStorage.setItem("velofetch_admin_key", key);
      rawDispatch({ type: "LOAD_SUCCESS", key, snapshot });
    } catch (err) {
      rawDispatch({
        type: "FAILURE",
        error: toUserMessage(err, "Failed to load DLQ."),
      });
    }
  }, []);

  useEffect(() => {
    const saved = sessionStorage.getItem("velofetch_admin_key");
    if (saved) {
      loadSnapshot(saved);
    }
  }, [loadSnapshot]);

  const dispatch = useCallback(
    async (intent: AdminDlqIntent) => {
      switch (intent.type) {
        case "KEY_INPUT_CHANGED":
          rawDispatch(intent);
          return;

        case "LOAD_DLQ": {
          const key = (intent.overrideKey ?? state.adminKeyInput).trim();
          await loadSnapshot(key);
          return;
        }

        case "REPLAY_ONE": {
          try {
            const msg = await container.manageDlqUseCase.replayOne(
              state.activeKey,
              intent.jobId
            );
            rawDispatch({ type: "ACTION_NOTICE", notice: msg });
            await loadSnapshot(state.activeKey);
          } catch (err) {
            rawDispatch({
              type: "FAILURE",
              error: toUserMessage(err, "Replay failed."),
            });
          }
          return;
        }

        case "REPLAY_ALL": {
          try {
            const msg = await container.manageDlqUseCase.replayAll(
              state.activeKey
            );
            rawDispatch({ type: "ACTION_NOTICE", notice: msg });
            await loadSnapshot(state.activeKey);
          } catch (err) {
            rawDispatch({
              type: "FAILURE",
              error: toUserMessage(err, "Bulk replay failed."),
            });
          }
          return;
        }

        case "PURGE_ALL": {
          if (!confirm("Purge all jobs from the dead-letter queue?")) return;
          try {
            const msg = await container.manageDlqUseCase.purgeAll(
              state.activeKey
            );
            rawDispatch({ type: "ACTION_NOTICE", notice: msg });
            await loadSnapshot(state.activeKey);
          } catch (err) {
            rawDispatch({
              type: "FAILURE",
              error: toUserMessage(err, "Purge failed."),
            });
          }
          return;
        }
      }
    },
    [loadSnapshot, state.activeKey, state.adminKeyInput]
  );

  return { state, dispatch };
}
