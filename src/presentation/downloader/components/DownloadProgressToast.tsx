"use client";

import React, { useEffect, useRef } from "react";
import { AlertCircle, Check, Download, Loader2, X } from "lucide-react";
import type { DownloadJob } from "@/domain/entities/media";

interface DownloadProgressToastProps {
  visible: boolean;
  job: DownloadJob | null;
  error: string | null;
  countdownLeft: number;
  onDismiss: () => void;
}

export function DownloadProgressToast({
  visible,
  job,
  error,
  onDismiss,
}: DownloadProgressToastProps) {
  const triggeredJobIdRef = useRef<string | null>(null);

  const isReady = job?.status === "ready";
  const downloadUrl = job?.downloadUrl ?? null;
  const jobId = job?.jobId ?? null;
  const filename = job?.filename || "velofetch-media";

  useEffect(() => {
    if (!visible || !isReady || !downloadUrl || !jobId) return;
    if (triggeredJobIdRef.current === jobId) return;

    triggeredJobIdRef.current = jobId;

    const anchor = document.createElement("a");
    anchor.href = downloadUrl;
    anchor.setAttribute("download", filename);
    anchor.rel = "noopener noreferrer";
    anchor.style.display = "none";
    document.body.appendChild(anchor);
    anchor.click();
    document.body.removeChild(anchor);
  }, [visible, isReady, downloadUrl, jobId, filename]);

  if (!visible || (!job && !error)) return null;

  const isFailed = job?.status === "failed" || Boolean(error && !job);
  const pct = isReady
    ? 100
    : Math.max(12, Math.min(96, Math.round((job?.progress ?? 0.25) * 100)));

  const title = isFailed
    ? "Download failed"
    : isReady
    ? "Download started!"
    : job?.stage || "Preparing stream...";

  return (
    <div className="fixed bottom-5 right-5 left-5 sm:left-auto sm:w-96 z-50 optical-glass rounded-2xl p-4 shadow-2xl animate-spring">
      <div className="flex items-start gap-3">
        <div
          className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 mt-0.5 ${
            isFailed
              ? "bg-red-500/15 text-red-600"
              : isReady
              ? "bg-[#10B981]/15 text-emerald-600"
              : "bg-[#4F46E5]/10 text-[#4F46E5]"
          }`}
        >
          {isFailed ? (
            <AlertCircle className="w-4 h-4" />
          ) : isReady ? (
            <Check className="w-4 h-4" />
          ) : (
            <Loader2 className="w-4 h-4 animate-spin" />
          )}
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between gap-2">
            <p className="text-xs sm:text-sm font-bold text-[#0F172A] truncate">
              {title}
            </p>
            <button
              type="button"
              onClick={onDismiss}
              aria-label="Close download toast"
              className="text-slate-400 hover:text-[#0F172A] cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>

          <p className="font-mono text-[11px] text-[#475569] truncate mt-0.5">
            {error || job?.errorMessage || job?.filename || "velofetch-media.mp4"}
          </p>

          {!isFailed && (
            <div className="w-full h-1.5 bg-slate-200 rounded-full overflow-hidden mt-2.5">
              <div
                className="h-full bg-gradient-to-r from-[#0F172A] to-[#4F46E5] rounded-full transition-all duration-300"
                style={{ width: `${pct}%` }}
              />
            </div>
          )}

          {isReady && downloadUrl && (
            <div className="mt-2.5 flex justify-end">
              <a
                href={downloadUrl}
                download={filename}
                className="text-[11px] font-semibold text-[#4F46E5] hover:underline inline-flex items-center gap-1"
              >
                <Download className="w-3 h-3" />
                <span>Download again</span>
              </a>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
