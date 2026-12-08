"use client";

import React from "react";
import { Download } from "lucide-react";
import type { MediaFormat } from "@/domain/entities/media";

interface FormatRowProps {
  format: MediaFormat;
  selected: boolean;
  onSelect: () => void;
  onDownload: () => void;
}

function formatBytes(bytes: number | null): string {
  if (!bytes || bytes <= 0) return "";
  const mb = bytes / (1024 * 1024);
  if (mb >= 1) return `${mb.toFixed(1)} MB`;
  return `${Math.round(bytes / 1024)} KB`;
}

export function FormatRow({
  format,
  selected,
  onSelect,
  onDownload,
}: FormatRowProps) {
  const sizeLabel = formatBytes(format.filesizeBytes);
  const isAudio = !format.hasVideo && format.hasAudio;
  const is4k = format.qualityLabel.includes("2160") || format.qualityLabel.includes("4K");

  return (
    <div
      onClick={onSelect}
      className={`p-3.5 rounded-2xl bg-white/80 hover:bg-white border flex items-center justify-between gap-3 transition-all cursor-pointer ${
        selected
          ? "border-[#4F46E5]/50 ring-1 ring-[#4F46E5]/20"
          : "border-slate-200/80"
      }`}
    >
      <div className="min-w-0">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-sm font-bold text-[#0F172A]">
            {format.qualityLabel}
            {sizeLabel ? ` — ${sizeLabel}` : ""}
          </span>

          {format.isWatermarkFree && !isAudio && (
            <span className="px-2 py-0.5 rounded-md font-mono text-[10px] font-semibold uppercase bg-[#10B981]/15 text-emerald-700 border border-[#10B981]/30">
              ORIGINAL STREAM
            </span>
          )}

          {is4k && (
            <span className="px-2 py-0.5 rounded-md font-mono text-[10px] font-semibold uppercase bg-amber-500/15 text-amber-700 border border-amber-500/30">
              4K UHD
            </span>
          )}

          {isAudio && (
            <span className="px-2 py-0.5 rounded-md font-mono text-[10px] font-semibold uppercase bg-[#4F46E5]/10 text-[#4F46E5] border border-[#4F46E5]/20">
              AUDIO ONLY
            </span>
          )}
        </div>

        <div className="font-mono text-[11px] text-[#475569] mt-0.5">
          {format.ext.toUpperCase()} •{" "}
          {isAudio ? "Original Audio Track" : "Original CDN Stream"}
        </div>
      </div>

      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          onDownload();
        }}
        className="btn-kinetic px-4 py-2 rounded-xl text-xs font-bold text-white flex items-center gap-1.5 shrink-0 cursor-pointer"
      >
        <Download className="w-3.5 h-3.5" />
        <span>Download</span>
      </button>
    </div>
  );
}
