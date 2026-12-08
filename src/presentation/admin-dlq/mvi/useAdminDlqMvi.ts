"use client";

import { useCallback, useReducer, useRef } from "react";
import { appContainer } from "@/data/di/container";
import { DomainError } from "@/domain/errors/DomainError";
import {
  initialAdminDlqState,
  type AdminDlqIntent,
} from "./AdminDlqContract";
import { adminDlqReducer } from "./adminDlqReducer";

export function useAdminDlqMvi() {
  const [state, rawDispatch] = useReducer(
    adminDlqReducer,
    initialAdminDlqState
  );
  const stateRef = useRef(state);
  stateRef.current = state;

  const dispatch = useCallback(async (intent: AdminDlqIntent) => {
    const current = stateRef.current;

    if (intent.type === "ADMIN_KEY_CHANGED") {
      rawDispatch(intent);
      return;
    }

    rawDispatch({ type: "LOADING" });

    try {
      if (intent.type === "LOAD_DLQ") {
        const snapshot = await appContainer.manageDlqUseCase.load(
          current.adminKey
        );
        rawDispatch({ type: "LOADED", snapshot });
      } else if (intent.type === "REPLAY_JOB") {
        await appContainer.manageDlqUseCase.replay(
          current.adminKey,
          intent.jobId
        );
        const snapshot = await appContainer.manageDlqUseCase.load(
          current.adminKey
        );
        rawDispatch({
          type: "LOADED",
          snapshot,
          notice: `Requeued job ${intent.jobId}.`,
        });
      } else if (intent.type === "PURGE_DLQ") {
        const count = await appContainer.manageDlqUseCase.purge(
          current.adminKey
        );
        const snapshot = await appContainer.manageDlqUseCase.load(
          current.adminKey
        );
        rawDispatch({
          type: "LOADED",
          snapshot,
          notice: `Purged ${count} dead-letter jobs.`,
        });
      }
    } catch (err) {
      const msg =
        err instanceof DomainError
          ? err.message
          : "Admin DLQ operation failed.";
      rawDispatch({ type: "FAILURE", error: msg });
    }
  }, []);

  return { state, dispatch };
}
