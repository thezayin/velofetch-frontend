"use client";

import { useCallback, useEffect, useReducer, useRef } from "react";
import { appContainer } from "@/data/di/container";
import { DomainError } from "@/domain/errors/DomainError";
import {
  initialDownloaderState,
  type DownloaderIntent,
} from "./DownloaderContract";
import { downloaderReducer } from "./downloaderReducer";

export function useDownloaderMvi() {
  const [state, rawDispatch] = useReducer(
    downloaderReducer,
    initialDownloaderState
  );
  const stateRef = useRef(state);
  stateRef.current = state;

  const stopStreamRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    let active = true;
    appContainer.inspectUrlUseCase.loadConfig().then((config) => {
      if (active) {
        rawDispatch({ type: "CONFIG_LOADED", config });
      }
    });
    return () => {
      active = false;
      stopStreamRef.current?.();
    };
  }, []);

  useEffect(() => {
    if (state.countdownLeft <= 0) return;
    const timer = setInterval(() => {
      rawDispatch({ type: "COUNTDOWN_TICK" });
    }, 1000);
    return () => clearInterval(timer);
  }, [state.countdownLeft]);

  const watchDownloadJob = useCallback((jobId: string) => {
    stopStreamRef.current?.();
    stopStreamRef.current = appContainer.manageDownloadUseCase.watchJob(
      jobId,
      (job) => {
        rawDispatch({ type: "JOB_UPDATED", job });
      },
      (err) => {
        rawDispatch({
          type: "JOB_FAILED",
          error: err.message || "Lost connection while tracking download.",
        });
      }
    );
  }, []);

  const dispatch = useCallback(
    async (intent: DownloaderIntent) => {
      const current = stateRef.current;

      switch (intent.type) {
        case "PASTE_CLIPBOARD": {
          try {
            const text = await navigator.clipboard.readText();
            if (text && text.trim()) {
              rawDispatch({ type: "URL_CHANGED", url: text.trim() });
            }
          } catch {
            // Clipboard permission denied or unavailable
          }
          return;
        }

        case "SUBMIT_INSPECT": {
          rawDispatch({ type: "INSPECT_LOADING" });
          setTimeout(() => {
            rawDispatch({ type: "SCAN_BEAM_FINISHED" });
          }, 950);

          try {
            const result = await appContainer.inspectUrlUseCase.execute(
              current.url,
              current.turnstileToken
            );
            rawDispatch({ type: "INSPECT_SUCCESS", result });
          } catch (err) {
            const msg =
              err instanceof DomainError
                ? err.message
                : "Failed to inspect URL. Please verify the link is public.";
            rawDispatch({ type: "INSPECT_FAILURE", error: msg });
          }
          return;
        }

        case "START_SINGLE_DOWNLOAD": {
          const formatId =
            intent.formatId ||
            current.selectedFormats[intent.item.id] ||
            intent.item.formats[0]?.formatId ||
            "bestvideo+bestaudio/best";

          try {
            const job = await appContainer.manageDownloadUseCase.startSingle(
              intent.item,
              formatId,
              current.turnstileToken
            );
            rawDispatch({
              type: "JOB_STARTED",
              job,
              countdown: current.config.countdownSeconds,
            });
            if (job.status !== "ready" && job.status !== "failed") {
              watchDownloadJob(job.jobId);
            }
          } catch (err) {
            const msg =
              err instanceof DomainError
                ? err.message
                : "Unable to start download job.";
            rawDispatch({ type: "JOB_FAILED", error: msg });
          }
          return;
        }

        case "START_BATCH_DOWNLOAD": {
          if (!current.inspectResult) return;
          try {
            const job = await appContainer.manageDownloadUseCase.startBatch(
              current.inspectResult.items,
              new Set(current.selectedItemIds),
              current.turnstileToken
            );
            rawDispatch({
              type: "JOB_STARTED",
              job,
              countdown: current.config.countdownSeconds,
            });
            if (job.status !== "ready" && job.status !== "failed") {
              watchDownloadJob(job.jobId);
            }
          } catch (err) {
            const msg =
              err instanceof DomainError
                ? err.message
                : "Unable to start batch ZIP download.";
            rawDispatch({ type: "JOB_FAILED", error: msg });
          }
          return;
        }

        default:
          rawDispatch(intent);
      }
    },
    [watchDownloadJob]
  );

  return { state, dispatch };
}
