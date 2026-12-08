"use client";

import { useCallback, useEffect, useReducer, useRef } from "react";
import { toast } from "sonner";
import { trackEvent } from "@/data/datasource/telemetry";
import { container } from "@/di/container";
import type { DownloadJob, MediaItem } from "@/domain/entities/media";
import { toUserMessage } from "@/domain/errors/DomainError";
import {
  type DownloaderIntent,
  downloaderReducer,
  initialDownloaderState,
} from "./DownloaderContract";

export function useDownloaderMvi(activePlatform?: string) {
  const [state, rawDispatch] = useReducer(
    downloaderReducer,
    initialDownloaderState
  );
  const unsubscribeRef = useRef<(() => void) | null>(null);
  const pendingMetaRef = useRef<MediaItem | null>(null);

  useEffect(() => {
    rawDispatch({
      type: "HISTORY_LOADED",
      history: container.manageDownloadUseCase.getHistory(),
    });
    container.inspectUrlUseCase
      .loadConfig()
      .then((config) => rawDispatch({ type: "CONFIG_LOADED", config }))
      .catch(() => {
        // retain defaults
      });

    return () => {
      if (unsubscribeRef.current) unsubscribeRef.current();
    };
  }, []);

  useEffect(() => {
    if (state.countdownLeft <= 0) return;
    const timer = setInterval(() => {
      rawDispatch({ type: "COUNTDOWN_TICK" });
    }, 1000);
    return () => clearInterval(timer);
  }, [state.countdownLeft]);

  const attachJobObserver = useCallback(
    (job: DownloadJob, meta: MediaItem | null) => {
      if (unsubscribeRef.current) {
        unsubscribeRef.current();
        unsubscribeRef.current = null;
      }
      pendingMetaRef.current = meta;
      const countdown = state.config.adsEnabled
        ? state.config.countdownSeconds
        : 0;
      rawDispatch({ type: "JOB_STARTED", job, countdown });

      if (job.status === "ready") {
        toast.success("Media ready to download!");
        if (meta) {
          const updated = container.manageDownloadUseCase.recordCompleted(
            meta,
            job
          );
          rawDispatch({ type: "HISTORY_LOADED", history: updated });
        }
        return;
      }
      if (job.status === "failed") return;

      unsubscribeRef.current = container.manageDownloadUseCase.observeJob(
        job.jobId,
        meta,
        (updatedJob) => {
          rawDispatch({ type: "JOB_UPDATED", job: updatedJob });
          if (updatedJob.status === "ready") {
            toast.success("Media ready to download!");
            trackEvent({
              event: "download_ready",
              platform: meta?.platform,
              meta: { jobId: updatedJob.jobId },
            });
          } else if (
            updatedJob.status === "failed" &&
            updatedJob.errorMessage
          ) {
            toast.error(updatedJob.errorMessage);
          }
        },
        (updatedHistory) => {
          rawDispatch({ type: "HISTORY_LOADED", history: updatedHistory });
        },
        (errMsg) => {
          rawDispatch({ type: "JOB_FAILED", error: errMsg });
          toast.error(errMsg);
        }
      );
    },
    [state.config.adsEnabled, state.config.countdownSeconds]
  );

  const dispatch = useCallback(
    async (intent: DownloaderIntent) => {
      switch (intent.type) {
        case "URL_CHANGED":
        case "TURNSTILE_VERIFIED":
        case "FORMAT_SELECTED":
          rawDispatch(intent);
          return;

        case "PASTE_CLIPBOARD": {
          try {
            const text = await navigator.clipboard.readText();
            if (text) {
              rawDispatch({ type: "URL_CHANGED", url: text.trim() });
              toast.success("Link pasted from clipboard");
            } else {
              toast.info("Clipboard is empty");
            }
          } catch {
            toast.error("Clipboard access blocked—paste manually with Cmd+V");
          }
          return;
        }

        case "SUBMIT_INSPECT": {
          rawDispatch({ type: "INSPECT_LOADING" });
          trackEvent({ event: "inspect_started", platform: activePlatform });
          try {
            const result = await container.inspectUrlUseCase.execute(
              state.url,
              state.turnstileToken
            );
            rawDispatch({ type: "INSPECT_SUCCESS", result });
            trackEvent({
              event: "inspect_succeeded",
              platform: result.platform,
              meta: { count: result.count, isMulti: result.isMultiVideo },
            });
          } catch (err) {
            const msg = toUserMessage(err, "Unable to inspect URL.");
            rawDispatch({ type: "INSPECT_FAILURE", error: msg });
            toast.error(msg);
          }
          return;
        }

        case "START_SINGLE_DOWNLOAD": {
          const formatId =
            state.selectedFormats[intent.item.id] ||
            intent.item.formats[0]?.formatId ||
            "bestvideo+bestaudio/best";
          trackEvent({
            event: "download_started",
            platform: intent.item.platform,
          });
          try {
            const job = await container.manageDownloadUseCase.startSingle(
              intent.item,
              formatId
            );
            attachJobObserver(job, intent.item);
          } catch (err) {
            const msg = toUserMessage(err, "Failed to start download.");
            rawDispatch({ type: "JOB_FAILED", error: msg });
            toast.error(msg);
          }
          return;
        }

        case "START_BATCH_DOWNLOAD": {
          if (!state.inspectResult || state.inspectResult.items.length === 0) {
            return;
          }
          const firstItem = state.inspectResult.items[0];
          const formatId =
            state.selectedFormats[firstItem.id] || "bestvideo+bestaudio/best";
          trackEvent({
            event: "batch_download_started",
            platform: state.inspectResult.platform,
            meta: { count: state.inspectResult.items.length },
          });
          try {
            const job = await container.manageDownloadUseCase.startBatch(
              state.inspectResult.items,
              formatId
            );
            attachJobObserver(job, firstItem);
          } catch (err) {
            const msg = toUserMessage(err, "Failed to start batch download.");
            rawDispatch({ type: "JOB_FAILED", error: msg });
            toast.error(msg);
          }
          return;
        }

        case "SELECT_HISTORY_ITEM":
          rawDispatch(intent);
          window.scrollTo({ top: 0, behavior: "smooth" });
          return;

        case "CLEAR_HISTORY":
          container.manageDownloadUseCase.clearHistory();
          rawDispatch(intent);
          toast.info("Local download history cleared");
          return;
      }
    },
    [
      activePlatform,
      attachJobObserver,
      state.inspectResult,
      state.selectedFormats,
      state.turnstileToken,
      state.url,
    ]
  );

  return {
    state,
    dispatch,
    resolveDownloadUrl: (rawUrl: string) =>
      container.manageDownloadUseCase.resolveDownloadUrl(rawUrl),
  };
}
