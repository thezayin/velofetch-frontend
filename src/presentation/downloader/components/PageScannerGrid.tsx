"use client";

import React from "react";
import { Check, Download, Play } from "lucide-react";
import type { MediaItem } from "@/domain/entities/media";

interface PageScannerGridProps {
  sourceUrl: string;
  items: MediaItem[];
  selectedItemIds: string[];
  onToggleItem: (itemId: string) => void;
  onToggleSelectAll: () => void;
  onDownloadSingle: (item: MediaItem) => void;
  onDownloadBatch: () => void;
}

function formatDuration(sec: number | null): string {
  if (!sec || sec <= 0) return "HD";
  const mins = Math.floor(sec / 60);
  const rem = Math.floor(sec % 60);
  return `${String(mins).padStart(2, "0")}:${String(rem).padStart(2, "0")}`;
}

function formatBytes(bytes: number | null): string {
  if (!bytes || bytes <= 0) return "Original";
  const mb = bytes / (1024 * 1024);
  return mb >= 1 ? `${mb.toFixed(1)} MB` : `${Math.round(bytes / 1024)} KB`;
}

export function PageScannerGrid({
  sourceUrl,
  items,
  selectedItemIds,
  onToggleItem,
  onToggleSelectAll,
  onDownloadSingle,
  onDownloadBatch,
}: PageScannerGridProps) {
  const allSelected =
    items.length > 0 && selectedItemIds.length === items.length;
  const targetCount =
    selectedItemIds.length > 0 ? selectedItemIds.length : items.length;

  return (
    <div className="animate-spring space-y-5">
      <div className="optical-glass rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <span className="px-2 py-0.5 rounded-md bg-[#10B981]/15 text-emerald-700 font-mono text-[10px] font-bold uppercase">
              Page Scanner
            </span>
            <span className="font-mono text-xs text-[#475569] truncate">
              {sourceUrl}
            </span>
          </div>
          <h2 className="font-display font-extrabold text-lg sm:text-xl text-[#0F172A] mt-1">
            {items.length} Videos Detected on Page
          </h2>
        </div>

        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={onToggleSelectAll}
            className="px-3.5 py-2 rounded-xl bg-white hover:bg-slate-50 border border-slate-200 text-xs font-bold text-[#0F172A] transition-colors cursor-pointer"
          >
            {allSelected ? "Deselect All" : "Select All"}
          </button>
          <button
            type="button"
            onClick={onDownloadBatch}
            className="btn-kinetic px-4 py-2 rounded-xl text-xs font-bold text-white flex items-center gap-1.5 cursor-pointer"
          >
            <span>Download Selected ({targetCount})</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {items.map((item) => {
          const isSelected = selectedItemIds.includes(item.id);
          const primaryFormat = item.formats[0];

          return (
            <div
              key={item.id}
              className={`optical-card rounded-2xl overflow-hidden flex flex-col ${
                isSelected ? "ring-2 ring-[#4F46E5]/60" : ""
              }`}
            >
              <div className="relative aspect-video overflow-hidden bg-slate-900">
                {item.thumbnailUrl ? (
                  <img
                    src={item.thumbnailUrl}
                    alt={item.title}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-800" />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/65 via-transparent to-transparent flex items-center justify-center">
                  <div className="w-10 h-10 rounded-full bg-white/25 backdrop-blur-md border border-white/40 flex items-center justify-center text-white">
                    <Play className="w-4 h-4 ml-0.5 fill-current" />
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => onToggleItem(item.id)}
                  aria-label={`Select ${item.title}`}
                  className="absolute top-2.5 left-2.5 w-7 h-7 rounded-lg bg-white/90 hover:bg-white border border-slate-200 flex items-center justify-center shadow-sm transition-colors cursor-pointer"
                >
                  {isSelected ? (
                    <span className="w-4 h-4 rounded bg-[#4F46E5] flex items-center justify-center text-white">
                      <Check className="w-3 h-3" />
                    </span>
                  ) : (
                    <span className="w-3.5 h-3.5 rounded border border-slate-400" />
                  )}
                </button>

                <span className="absolute top-2.5 right-2.5 px-2 py-0.5 rounded-md font-mono text-[10px] font-bold bg-slate-950/75 text-white backdrop-blur-md">
                  {primaryFormat?.qualityLabel || "HD"}
                </span>

                <span className="absolute bottom-2.5 right-2.5 font-mono text-[11px] font-semibold px-2 py-0.5 rounded-md bg-slate-950/75 text-white backdrop-blur-md">
                  {formatDuration(item.durationSeconds)}
                </span>
              </div>

              <div className="p-4 flex-1 flex flex-col justify-between gap-3">
                <h3 className="text-sm font-bold text-[#0F172A] leading-snug line-clamp-2">
                  {item.title}
                </h3>

                <div className="flex items-center justify-between pt-2.5 border-t border-slate-100">
                  <span className="font-mono text-xs font-medium text-[#475569]">
                    {formatBytes(primaryFormat?.filesizeBytes ?? null)}
                  </span>
                  <button
                    type="button"
                    onClick={() => onDownloadSingle(item)}
                    className="btn-kinetic px-3.5 py-1.5 rounded-lg text-xs font-bold text-white flex items-center gap-1.5 cursor-pointer"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Download</span>
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
